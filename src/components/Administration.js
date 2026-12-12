import React from "react";
import data from "../data/administration.json";

const Administration = () => {
  return (
    <div id="administration" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>

        <div className="row">
          {data.administrators.map((admin) => (
            <div key={admin.name} className="col-md-3 col-sm-6">
              <div className="course">
                <div className="course-img">
                  <img src={admin.image} alt={admin.name} />
                </div>
                <div className="course-details">
                  <h4 className="course-title">{admin.name}</h4>
                  <p className="course-category">{admin.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* /Administration */}
    </div>
  );
};

export default Administration;
