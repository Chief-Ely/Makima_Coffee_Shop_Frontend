// import React, { useEffect, useState } from "react";
// import { getCoffees, addToCart } from "../api/api";
// import Modal from "../components/Modal";
// import "bootstrap/dist/css/bootstrap.min.css";

// const Shopping = () => {
//   const [coffees, setCoffees] = useState([]);
//   const [modal, setModal] = useState({ show: false, message: "" });
//   const [loading, setLoading] = useState(true); // loading state

//   const user = JSON.parse(localStorage.getItem("user"));

//   useEffect(() => {
//     const fetchCoffees = async () => {
//       try {
//         const res = await getCoffees();
//         if (res.success && Array.isArray(res.data)) {
//           setCoffees(res.data);
//         } else {
//           setModal({ show: true, message: res.message || "Failed to load coffees" });
//         }
//       } catch (err) {
//         setModal({ show: true, message: err.message || "Failed to load coffees" });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchCoffees();
//   }, []);

//   const handleAddToCart = async (coffeeId) => {
//     if (!user) {
//       setModal({ show: true, message: "You must be logged in to add items to the cart." });
//       return;
//     }

//     try {
//       const res = await addToCart({ user_id: user.id, coffee_id: coffeeId, amount: 1 });
//       setModal({ show: true, message: res.message || (res.success ? "Item added to cart!" : "Failed to add item") });
//     } catch (err) {
//       setModal({ show: true, message: err.message || "Failed to add item" });
//     }
//   };

//   return (
//     <div className="container py-4">
//       <h2 className="mb-4 text-center text-dark fw-bold">Available Coffee Today</h2>

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       ) : (
//         <div className="row g-3">
//           {coffees.map((coffee) => (
//             <div key={coffee.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
//               <div className="card h-100 shadow-sm">
//                 <img
//                   src={coffee.image_path}
//                   className="card-img-top"
//                   alt={coffee.name}
//                   style={{ height: "150px", objectFit: "cover" }}
//                   loading="lazy"
//                 />
//                 <div className="card-body d-flex flex-column">
//                   <h6 className="card-title fs-6">{coffee.name}</h6>
//                   <p className="card-text flex-grow-1 fs-7" style={{ wordBreak: "break-word", fontSize: "0.8em"}}>
//                     {coffee.description}
//                   </p>
//                   <p className="fw-bold mb-2 fs-6">₱{Number(coffee.price || 0).toFixed(2)}</p>
//                   <button
//                     onClick={() => handleAddToCart(coffee.id)}
//                     className="btn btn-dark btn-sm mt-auto"
//                   >
//                     Add to Cart
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       <Modal
//         show={modal.show}
//         title="Notification"
//         message={modal.message}
//         onClose={() => setModal({ show: false, message: "" })}
//       />
//     </div>

//   );
// };

// export default Shopping;
import React, { useEffect, useState } from "react";
import { getCoffees, addToCart } from "../api/api";
import Modal from "../components/Modal";
import "bootstrap/dist/css/bootstrap.min.css";

const Shopping = () => {
  const [coffees, setCoffees] = useState([]);
  const [modal, setModal] = useState({ show: false, message: "" });
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState({});
  const [toast, setToast] = useState({ show: false, message: "" });

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchCoffees = async () => {
      try {
        const res = await getCoffees();
        if (res.success && Array.isArray(res.data)) {
          setCoffees(res.data);
        } else {
          setModal({
            show: true,
            message: res.message || "Failed to load coffees",
          });
        }
      } catch (err) {
        setModal({
          show: true,
          message: err.message || "Failed to load coffees",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchCoffees();
  }, []);

  const handleAddToCart = async (coffeeId) => {
    if (!user) {
      setModal({
        show: true,
        message: "You must be logged in to add items to the cart.",
      });
      return;
    }

    setAdding((prev) => ({ ...prev, [coffeeId]: true }));

    try {
      const res = await addToCart({
        user_id: user.id,
        coffee_id: coffeeId,
        amount: 1,
      });

      if (res.success) {
        // ✅ Show Bootstrap toast for success
        setToast({ show: true, message: res.message || "Item added to cart!" });
        setTimeout(() => setToast({ show: false, message: "" }), 3000);
      } else {
        // ❌ Modal for API-level error
        setModal({ show: true, message: res.message || "Failed to add item" });
      }
    } catch (err) {
      // ❌ Modal for system or server errors
      setModal({ show: true, message: err.message || "Failed to add item" });
    } finally {
      setAdding((prev) => ({ ...prev, [coffeeId]: false }));
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center text-dark fw-bold">
        Available Coffee Today
      </h2>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {coffees.map((coffee) => (
            <div key={coffee.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <div className="card h-100 shadow-sm">
                <img
                  src={coffee.image_path}
                  className="card-img-top"
                  alt={coffee.name}
                  style={{ height: "150px", objectFit: "cover" }}
                  loading="lazy"
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title fs-6">{coffee.name}</h6>
                  <p
                    className="card-text flex-grow-1 fs-7"
                    style={{ wordBreak: "break-word", fontSize: "0.8em" }}
                  >
                    {coffee.description}
                  </p>
                  <p className="fw-bold mb-2 fs-6">
                    ₱{Number(coffee.price || 0).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleAddToCart(coffee.id)}
                    className="btn btn-dark btn-sm mt-auto d-flex align-items-center justify-content-center"
                    disabled={adding[coffee.id]}
                  >
                    {adding[coffee.id] ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Adding...
                      </>
                    ) : (
                      "Add to Cart"
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ❌ Modal only for errors or login required */}
      <Modal
        show={modal.show}
        title="Notification"
        message={modal.message}
        onClose={() => setModal({ show: false, message: "" })}
      />

      {/* ✅ Toast for success */}
      <div
        className="position-fixed bottom-0 end-0 p-3"
        style={{ zIndex: 9999 }}
      >
        <div
          className={`toast align-items-center text-white bg-success border-0 fade ${
            toast.show ? "show" : ""
          }`}
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body fw-semibold">{toast.message}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setToast({ show: false, message: "" })}
            ></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shopping;
