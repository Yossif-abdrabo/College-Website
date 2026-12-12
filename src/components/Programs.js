import React from 'react';
import data from "../data/programs.json";

const Programs = () => {
  return (
    <div id="programs" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>
        {/* /row */}

        {data.programs.map((program) => (
          <div key={program.level} className="row">
            <div className="col-md-12">
              <h3>{program.level}</h3>
              <div className="row">
                {program.items.map((item) => (
                  <div key={item.name} className="col-md-4">
                    <div className="course">
                      <div className="course-details">
                        <h4 className="course-title">{item.name}</h4>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        {/* /programs */}

        <div className="row">
          <div className="center-btn">
            <a className="main-button icon-button" href={data.buttonHref}>{data.buttonLabel}</a>
          </div>
        </div>
      </div>
      {/* /container */}
      {/* /Programs */}
    </div>
  );
};

export default Programs;
