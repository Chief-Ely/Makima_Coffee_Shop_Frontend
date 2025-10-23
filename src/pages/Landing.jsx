import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div
      className="vh-100 d-flex flex-column align-items-center justify-content-center position-relative"
      style={{
        backgroundImage: "url('/images/bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
        textAlign: "center",
        color: "white",
      }}
    >
      {/* Optional subtle overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 1,
        }}
      ></div>

      {/* Main Content */}
      <div style={{ zIndex: 2 }}>
        <h1
          className="display-2 fw-bold mb-4"
          style={{ textShadow: "2px 2px 10px rgba(0,0,0,0.7)" }}
        >
          Maki's Coffee Shop
        </h1>
        <p
          className="lead mb-5"
          style={{ fontSize: "1.5rem", textShadow: "1px 1px 5px rgba(0,0,0,0.5)" }}
        >
          Premium coffees, freshly brewed for you
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <button
            className="btn btn-lg fw-bold"
            onClick={() => navigate("/login")}
            style={{background:"#FF6B6B", color:"white"}}
          >
            Login
          </button>
          <button
            className="btn btn-lg fw-bold"
            onClick={() => navigate("/register")}
            style={{background:"#000000", color:"white"}}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
