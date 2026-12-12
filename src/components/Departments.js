import React from 'react';
import data from "../data/departments.json";

const Departments = () => {
  return (
    <div id="departments" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>

        <div className="row">
          {data.departments.map((dept) => (
            <div key={dept.name} className="col-md-4">
              <div className="feature">
                <i className={`feature-icon fa ${dept.icon}`}></i>
                <div className="feature-content">
                  <h4>{dept.name}</h4>
                  <p>{dept.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* /Departments */}
    </div>
  );
};

export default Departments;
