import React from 'react';
import data from "../data/gallery.json";

const Gallery = () => {
  return (
    <div id="gallery" className="section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{data.title}</h2>
          <p className="lead">{data.description}</p>
        </div>

        <div className="row">
          {data.images.map((img, index) => (
            <div key={img} className="col-md-4">
              <div className="course">
                <div className="course-img">
                  <img src={img} alt={`Gallery ${index + 1}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* /Gallery */}
    </div>
  );
};

export default Gallery;
