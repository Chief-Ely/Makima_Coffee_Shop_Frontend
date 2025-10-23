import React, { useState } from "react";
import Modal from "../components/Modal";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  const [modal, setModal] = useState({ show: false, message: "" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false); // CHANGED/ADDED

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true); // CHANGED/ADDED

    // For demo purposes, just show a success modal
    setTimeout(() => { // simulate async behavior
      setModal({ show: true, message: "Thank you! Your message has been sent." });
      setForm({ name: "", email: "", message: "" });
      setLoading(false); // CHANGED/ADDED
    }, 1000);
  };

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
          maxWidth: "600px",
          width: "100%",
          zIndex: 2,
          borderRadius: "1rem",
          backgroundColor: "rgba(255,255,255,0.95)", // CHANGED/ADDED
          backdropFilter: "blur(8px)",               // CHANGED/ADDED
        }}
      >
        <div className="card-body">
          <h1 className="card-title display-5 fw-bold mb-4 text-dark text-center">
            Contact Us
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="form-control"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-control"
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="form-control"
                rows="5"
                placeholder="Type your message here..."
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
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      <Modal
        show={modal.show}
        title="Notification"
        message={modal.message}
        onClose={() => setModal({ show: false, message: "" })}
      />
    </div>
  );
};

export default Contact;
