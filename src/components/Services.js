import React from 'react';
import data from "../data/services.json";

const Services = () => {
  return (
    <div id="services" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>
        {/* /row */}

        <div className="row">
          {data.services.map((service) => (
            <div key={service.title} className="col-md-4">
              <div className="feature">
                <i className={`feature-icon fa ${service.icon}`}></i>
                <div className="feature-content">
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* /Services */}
    </div>
  );
};

export default Services;
