import React, { useState } from "react";
import data from "../data/navbar.json";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      id="header"
      className={`transparent-nav ${isOpen ? "nav-collapse" : ""}`}
    >
      <div className="container">
        <div className="navbar-header">
          {/* Logo */}
          <div className="navbar-brand">
            <a className="nav-logo" href="#home">
              <img
                className="nav-logo-img"
                src={data.logo}
                alt={data.logoAlt}
              />
            </a>
          </div>
          {/* /Logo */}

          {/* Mobile toggle */}
          <button
            className={`navbar-toggle ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={data.toggleLabel}
          >
            <span></span>
          </button>
          {/* /Mobile toggle */}
        </div>

        {/* Navigation */}
        <nav id="nav" className={isOpen ? "open" : ""}>
          <ul className="main-menu nav navbar-nav navbar-right">
            {data.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* /Navigation */}
      </div>
    </header>
  );
};

export default Navbar;
