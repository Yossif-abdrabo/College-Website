import React, { useState } from 'react';
import data from "../data/contact.json";

const Contact = () => {
  const [messageStatus, setMessageStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessageStatus('');
    setIsSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.');
      }

      form.reset();
      setMessageStatus(data.form.successMessage);
    } catch (error) {
      setMessageStatus(error.message || data.form.errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <div id="contact" className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-md-offset-2 text-center">
              <h2 className="white-text">{data.title}</h2>
              <p className="lead white-text">{data.description}</p>
              <a className="main-button icon-button" href={data.buttonHref}>{data.buttonLabel}</a>
            </div>
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      {/* /Contact Section */}

      {/* Contact Form Section */}
      <div id="contact-form" className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              {/* Contact Form */}
              <form onSubmit={handleSubmit}>
                <div className="contact-form">
                  {data.form.fields.map((field) => (
                    <div className="input" key={field.name}>
                      {field.type === 'textarea' ? (
                        <textarea
                          name={field.name}
                          placeholder={field.placeholder}
                          maxLength={field.maxLength}
                          required
                        />
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          maxLength={field.maxLength}
                          required
                        />
                      )}
                    </div>
                  ))}
                  <button type="submit" className="main-button icon-button" disabled={isSending}>
                    {isSending ? data.form.sendingLabel : data.form.submitLabel}
                  </button>
                  {messageStatus && <p role="status">{messageStatus}</p>}
                </div>
              </form>
            </div>

            <div className="col-md-6">
              {/* Contact Information */}
              <div className="contact-details">
                <ul>
                  {data.details.map((detail) => (
                    <li key={detail.icon}>
                      <i className={`fa ${detail.icon}`}></i>
                      {detail.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      {/* /Contact Form Section */}

      {/* Google Maps Section */}
      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h2 className="text-center">{data.map.title}</h2>
              <div className="map-responsive">
                <iframe
                  title={data.map.title}
                  src={data.map.embedUrl}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </div>
      {/* /Google Maps Section */}
    </>
  );
};

export default Contact;