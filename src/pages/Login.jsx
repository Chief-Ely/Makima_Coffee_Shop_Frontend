
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";
import Modal from "../components/Modal";
import "bootstrap/dist/css/bootstrap.min.css";

const Login = ({ setIsLoggedIn, isLoggedIn }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modal, setModal] = useState({ show: false, message: "" });
  const [loading, setLoading] = useState(false); // CHANGED/ADDED

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/home"); // redirect automatically if logged in
    }
  }, [isLoggedIn, navigate]);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true); // CHANGED/ADDED
  //   try {
  //     const res = await loginUser(email, password);
  //     if (res.success) {
  //       localStorage.setItem("user", JSON.stringify(res.user));
  //       setIsLoggedIn(true); // triggers useEffect to navigate
  //     } else {
  //       setModal({ show: true, message: res.message || "Invalid credentials" });
  //     }
  //   } catch (err) {
  //     setModal({ show: true, message: "Wrong credentials" });
  //   }
  //   setLoading(false); // CHANGED/ADDED
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(email, password);

      if (res.success) {
        localStorage.setItem("user", JSON.stringify(res.user));
        setIsLoggedIn(true);
        console.log(res.message);
      } else {
        setModal({ show: true, message: "Invalid credentials" });
      }
    } catch (err) {
      console.error("Login error:", err);

      // Simplified logic
      if (err.response && err.response.status == 401) {
        setModal({ show: true, message: "Invalid credentials" });
      } else {
        setModal({ show: true, message: "Server crashed or unavailable" });
      }
    }

    setLoading(false);
  };



  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center position-relative"
      style={{
        backgroundImage: "url('/images/bg.webp')", // CHANGED/ADDED
        backgroundSize: "cover",                  // CHANGED/ADDED
        backgroundPosition: "center",             // CHANGED/ADDED
        backgroundRepeat: "no-repeat",            // CHANGED/ADDED
        overflow: "hidden",                        // CHANGED/ADDED
      }}
    >
      <div
        className="card shadow-lg p-4 position-relative"
        style={{
          maxWidth: "400px",
          width: "100%",
          zIndex: 2,
          borderRadius: "1rem",
          backgroundColor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(8px)", // CHANGED/ADDED: glass effect
        }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Login</h2>
          <p className="text-muted"></p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 fw-bold py-2 d-flex justify-content-center align-items-center" // CHANGED/ADDED
            disabled={loading} // CHANGED/ADDED
          >
            {loading && (
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
            )}
            {loading ? "Logging in..." : "Login"} {/* CHANGED/ADDED */}
          </button>
        </form>

        <div className="mt-3 text-center">
          <small className="text-muted">
            Don't have an account? <a href="/register">Register here</a>
          </small>
        </div>
      </div>

      <Modal
        show={modal.show}
        title="Login Error"
        message={modal.message}
        onClose={() => setModal({ show: false, message: "" })}
      />
    </div>
  );
};

export default Login;
