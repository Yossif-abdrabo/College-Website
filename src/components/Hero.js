import React from "react";
import data from "../data/hero.json";

const Hero = () => {
  return (
    <div id="home" className="hero-area">
      {/* Backgound Image */}
      <div
        className="bg-image bg-parallax overlay"
        style={{ backgroundImage: `url(${data.backgroundImage})` }}
      ></div>
      {/* /Backgound Image */}

      <div className="home-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-md-8 row_conatiner">
              {/* Logo */}
              <div className="hero-logo ">
                <img
                  src={data.logo}
                  alt={data.logoAlt}
                />
              </div>
              <div className="text-container">
                <h1 className="white-text">{data.title}</h1>
                <p className="lead white-text">{data.subtitle}</p>
                <p className="white-text">{data.description}</p>
                <a className="main-button icon-button" href={data.buttonHref}>
                  {data.buttonLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
