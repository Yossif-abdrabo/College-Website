import React from "react";
import data from "../data/news.json";

const News = () => {
  return (
    <div id="news" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>
        {/* /row */}

        <div className="row">
          {data.items.map((item) => (
            <div key={item.title} className="col-md-4">
              <div className="course">
                <div className="course-img">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="course-details">
                  <h4 className="course-title">{item.title}</h4>
                  <p className="course-category">{item.date}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* /row */}

        <div className="row">
          <div className="center-btn">
            <a className="main-button icon-button" href={data.buttonHref}>
              {data.buttonLabel}
            </a>
          </div>
        </div>
      </div>
      {/* /container */}
      {/* /News */}
    </div>
  );
};

export default News;
