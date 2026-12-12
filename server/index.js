const http = require("http");
const path = require("path");
const { mkdir, readFile, writeFile } = require("fs/promises");
const { randomUUID } = require("crypto");

const PORT = 5000;
const DATA_DIRECTORY = path.join(__dirname, "..", "data");
const MESSAGES_FILE = path.join(DATA_DIRECTORY, "messages.json");
const MAX_BODY_SIZE = 10 * 1024;
const FIELD_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 2000,
};

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(data));
}

async function readJsonBody(request) {
  let body = "";

  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_SIZE) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }
  }

  try {
    return JSON.parse(body);
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.statusCode = 400;
    throw error;
  }
}

function validateMessage(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Please provide your contact details and message." };
  }

  const message = {};
  for (const [field, limit] of Object.entries(FIELD_LIMITS)) {
    if (typeof input[field] !== "string" || !input[field].trim()) {
      return { error: `Please enter a ${field}.` };
    }

    message[field] = input[field].trim();
    if (message[field].length > limit) {
      return { error: `${field} must be ${limit} characters or fewer.` };
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) {
    return { error: "Please enter a valid email address." };
  }

  return { message };
}

let saveQueue = Promise.resolve();

function saveMessage(message) {
  const save = saveQueue.then(async () => {
    let messages = [];
    try {
      messages = JSON.parse(await readFile(MESSAGES_FILE, "utf8"));
      if (!Array.isArray(messages)) {
        throw new Error("The saved messages file must contain a JSON array.");
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    messages.push(message);
    await mkdir(DATA_DIRECTORY, { recursive: true });
    await writeFile(MESSAGES_FILE, `${JSON.stringify(messages, null, 2)}\n`);
  });

  saveQueue = save.catch(() => {});
  return save;
}

const server = http.createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/api/health") {
    sendJson(response, 200, { status: "ok" });
    return;
  }

  if (request.method !== "POST" || request.url !== "/api/messages") {
    sendJson(response, 404, { error: "Route not found." });
    return;
  }

  try {
    const input = await readJsonBody(request);
    const result = validateMessage(input);
    if (result.error) {
      sendJson(response, 400, { error: result.error });
      return;
    }

    const message = {
      id: randomUUID(),
      ...result.message,
      createdAt: new Date().toISOString(),
    };
    await saveMessage(message);
    sendJson(response, 201, { message: "Your message was received." });
  } catch (error) {
    if (error.statusCode) {
      sendJson(response, error.statusCode, { error: error.message });
      return;
    }

    console.error("Unable to save contact message:", error);
    sendJson(response, 500, {
      error: "Unable to save your message. Please try again later.",
    });
  }
});

server.listen(PORT, () => {
  console.log(`Backend is running at http://localhost:${PORT}`);
});
