import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center position-relative" // CHANGED/ADDED
      style={{
        backgroundImage: "url('/images/bg.webp')", // CHANGED/ADDED
        backgroundSize: "cover",                   // CHANGED/ADDED
        backgroundPosition: "center",              // CHANGED/ADDED
        backgroundRepeat: "no-repeat",             // CHANGED/ADDED
        overflow: "hidden",                        // CHANGED/ADDED
      }}
    >
      <div
        className="card shadow-lg p-4 position-relative" // CHANGED/ADDED
        style={{
          maxWidth: "700px",                          // CHANGED/ADDED
          width: "100%",
          zIndex: 2,
          borderRadius: "1rem",
          backgroundColor: "rgba(255,255,255,0.95)", // CHANGED/ADDED
          backdropFilter: "blur(8px)",               // CHANGED/ADDED
        }}
      >
        <div className="card-body text-center">
          <h1 className="card-title display-5 fw-bold mb-4 text-dark">
            About Us
          </h1>
          <p className="card-text text-muted mb-3">
            Welcome to our Coffee Shop! We serve freshly brewed coffee and a variety of specialty drinks. Our mission is to provide quality coffee and excellent customer service.
          </p>
          <p className="card-text text-muted">
            Visit our shop to enjoy your favorite drinks or order online for delivery.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
