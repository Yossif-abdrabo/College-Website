import React from 'react';
import data from "../data/about.json";

const About = () => {
  return (
    <div id="about" className="section">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="section-header">
              <h2>{data.title}</h2>
              <p className="lead">{data.description}</p>
            </div>

            {data.features.map((feature) => (
              <div className="feature" key={feature.title}>
                <i className={`feature-icon fa ${feature.icon}`}></i>
                <div className="feature-content">
                  <h4>{feature.title}</h4>
                  <p>
                    {feature.description.map((line, index) => (
                      <React.Fragment key={line}>
                        {index > 0 && <br />}
                        {feature.description.length > 1 && "• "}
                        {line}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-6">
            <div className="about-img">
              <img src={data.image} alt={data.imageAlt} />
            </div>
          </div>
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* /About */}
    </div>
  );
};

export default About;