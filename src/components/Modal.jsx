// // src/components/Modal.jsx
// import React from "react";

// const Modal = ({ show, onClose, title, message }) => {
//   if (!show) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//       <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
//         <h2 className="text-lg font-semibold mb-2">{title}</h2>
//         <p className="text-gray-700 mb-4">{message}</p>
//         <button
//           onClick={onClose}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           OK
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Modal;
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Modal = ({ show, onClose, title, message }) => {
  return (
    <div
      className={`modal fade ${show ? "show d-block" : ""}`}
      tabIndex="-1"
      aria-hidden={!show}
      style={{ backgroundColor: show ? "rgba(0,0,0,0.5)" : "transparent" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">{message}</div>
          <div className="modal-footer">
            <button type="button" className="btn btn-primary" onClick={onClose}>
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;

