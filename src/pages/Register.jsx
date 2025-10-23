// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { registerUser } from "../api/api";
// import Modal from "../components/Modal";
// import "bootstrap/dist/css/bootstrap.min.css";

// const Register = () => {
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [modal, setModal] = useState({ show: false, message: "" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await registerUser(name, email, password);
//       if (res.success) {
//         setModal({ show: true, message: "Registration successful! Redirecting to login..." });
//         setTimeout(() => navigate("/login"), 1500);
//       }
//     } catch (err) {
//       let msg = err.message || "Registration failed.";
//       if (err.errors) {
//         msg = Object.values(err.errors).flat().join("\n");
//       }
//       setModal({ show: true, message: msg });
//     }
//   };

//   return (
//     <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
//       <div className="card shadow-lg p-4" style={{ maxWidth: "400px", width: "100%" }}>
//         <div className="text-center mb-4">
//           <h2 className="fw-bold text-dark">Register</h2>
//           <p className="text-muted">Create your account to start shopping.</p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label htmlFor="name" className="form-label">
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="form-control"
//               placeholder="Enter your name"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="form-control"
//               placeholder="Enter your email"
//               required
//             />
//           </div>

//           <div className="mb-4">
//             <label htmlFor="password" className="form-label">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="form-control"
//               placeholder="Enter your password"
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-dark w-100">
//             Register
//           </button>
//         </form>

//         <div className="mt-3 text-center">
//           <small className="text-muted">
//             Already have an account? <a href="/login">Login here</a>
//           </small>
//         </div>
//       </div>

//       <Modal
//         show={modal.show}
//         title="Registration"
//         message={modal.message}
//         onClose={() => setModal({ show: false, message: "" })}
//       />
//     </div>
//   );
// };

// export default Register;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/api";
import Modal from "../components/Modal";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modal, setModal] = useState({ show: false, message: "" });
  const [loading, setLoading] = useState(false); // CHANGED/ADDED

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // CHANGED/ADDED

    try {
      const res = await registerUser(name, email, password);
      if (res.success) {
        setModal({ show: true, message: "Registration successful! Redirecting to login..." });
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      let msg = err.message || "Registration failed.";
      if (err.errors) {
        msg = Object.values(err.errors).flat().join("\n");
      }
      setModal({ show: true, message: msg });
    }
    setLoading(false); // CHANGED/ADDED
  };

  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center position-relative"
      style={{
        backgroundImage: "url('/images/bg.webp')", // CHANGED/ADDED
        backgroundSize: "cover",                  // CHANGED/ADDED
        backgroundPosition: "center",             // CHANGED/ADDED
        backgroundRepeat: "no-repeat",            // CHANGED/ADDED
        overflow: "hidden",                       // CHANGED/ADDED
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
          backdropFilter: "blur(8px)", // CHANGED/ADDED
        }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Register</h2>
          <p className="text-muted">Create your account to start shopping.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              placeholder="Enter your name"
              required
            />
          </div>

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
            {loading ? "Registering..." : "Register"} {/* CHANGED/ADDED */}
          </button>
        </form>

        <div className="mt-3 text-center">
          <small className="text-muted">
            Already have an account? <a href="/login">Login here</a>
          </small>
        </div>
      </div>

      <Modal
        show={modal.show}
        title="Registration"
        message={modal.message}
        onClose={() => setModal({ show: false, message: "" })}
      />
    </div>
  );
};

export default Register;
