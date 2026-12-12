import React from "react";
import data from "../data/footer.json";

const Footer = () => {
  return (
    <>
      <footer id="footer" className="section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="footer-logo">
                <a className="logo" href="#home">
                  <img src={data.logo} alt={data.logoAlt} />
                </a>
                <h3 className="footer-title">{data.title}</h3>
                <p className="footer-subtitle">{data.subtitle}</p>
              </div>
            </div>

            {/* footer nav */}
            <div className="col-md-6">
              <ul className="footer-nav">
                {data.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* /footer nav */}
          </div>
          {/* /row */}

          {/* row */}
          <div id="bottom-footer" className="row">
            {/* social */}
            <div className="col-md-12 text-center">
              <ul className="footer-social">
                {data.socialLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className={link.name} aria-label={link.name}>
                      <i className={`fa ${link.icon}`}></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* /social */}

            {/* copyright */}
            <div className="col-md-12 text-center mt-3">
              <div className="footer-copyright">
                <span>
                  &copy; {data.copyright}
                </span>
              </div>
            </div>
            {/* /copyright */}
          </div>
          {/* /row */}
        </div>
        {/* /container */}
      </footer>
      {/* /Footer */}
    </>
  );
};

export default Footer;
