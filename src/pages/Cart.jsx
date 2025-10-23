// import React, { useEffect, useState } from "react";
// import { getCart, updateCartItemsAmounts } from "../api/api"; // Only batch update
// import Modal from "../components/Modal";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { useNavigate } from "react-router-dom"; // For redirect to confirmation page

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [modal, setModal] = useState({ show: false, message: "" });
//   const [loading, setLoading] = useState(true);
//   const [updateLoading, setUpdateLoading] = useState(false);

//   const navigate = useNavigate();

//   // Stable user object to avoid re-fetching
//   const [user] = useState(() => JSON.parse(localStorage.getItem("user")));

//   // Fetch cart only once on mount
//   useEffect(() => {
//     const fetchCart = async () => {
//       if (!user) return;

//       try {
//         const res = await getCart(user.id);
//         if (res.success && Array.isArray(res.data)) {
//           setCartItems(res.data);
//         } else {
//           setModal({ show: true, message: res.message || "Failed to load cart" });
//         }
//       } catch (err) {
//         setModal({ show: true, message: err.message || "Failed to load cart" });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCart();
//   }, [user]);

//   // Calculate total price
//   const totalPrice = cartItems.reduce((sum, item) => {
//     const price = Number(item.coffee?.price) || 0;
//     const amount = Number(item.amount) || 0;
//     return sum + price * amount;
//   }, 0);

//   // Handle "Proceed to Confirmation" button
//   const handleProceed = async () => {
//     if (!user) {
//       setModal({ show: true, message: "You must be logged in to continue." });
//       return;
//     }

//     if (cartItems.length === 0) {
//       setModal({ show: true, message: "Your cart is empty." });
//       return;
//     }

//     setUpdateLoading(true);
//     try {
//       // Send updated amounts to backend
//       const updatePayload = cartItems.map((item) => ({
//         cart_id: item.id,
//         amount: item.amount,
//       }));

//       const updateRes = await updateCartItemsAmounts(updatePayload);
//       if (!updateRes.success) {
//         setModal({ show: true, message: updateRes.message || "Failed to update cart amounts." });
//         setUpdateLoading(false);
//         return;
//       }

//       // Redirect to confirmation page
//       navigate("/confirmation", { state: { cartItems, totalPrice } });
//     } catch (err) {
//       setModal({ show: true, message: err.message || "Failed to proceed." });
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   return (
//     <div className="container py-4">
//       <h2 className="text-2xl font-bold mb-4">{user?.name}'s Cart</h2>

//       {loading ? (
//         <div className="d-flex justify-content-center py-5">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       ) : cartItems.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <>
//           <ul className="list-group mb-3">
//             {cartItems.map((item) => {
//               const price = Number(item.coffee?.price) || 0;
//               const amount = Number(item.amount) || 0;

//                 return (
//                     <li
//                         key={item.id}
//                         className="list-group-item d-flex align-items-center justify-content-between"
//                     >
//                         <div className="d-flex align-items-center">
//                             <img
//                                 src={item.coffee?.image_path || ""}
//                                 alt={item.coffee?.name}
//                                 className="me-3"
//                                 style={{ width: "60px", height: "60px", objectFit: "cover" }}
//                                 loading="lazy"
//                             />
//                             <div>
//                                 <h6 className="mb-1">{item.coffee?.name}</h6>
//                                 <p className="mb-0">₱{price.toFixed(2)}</p>
//                             </div>
//                         </div>


//                         <div className="d-flex align-items-center">
//                             {/* Amount input */}
//                             <input
//                       type="number"
//                       min={1}
//                       max={10}
//                       value={amount}
//                       className="form-control form-control-sm me-3 text-center"
//                       style={{ width: "60px" }}
//                       onChange={(e) =>
//                         setCartItems((prev) =>
//                           prev.map((ci) =>
//                             ci.id === item.id
//                               ? {
//                                   ...ci,
//                                   amount: Math.max(1, Math.min(10, Number(e.target.value))),
//                                 }
//                               : ci
//                           )
//                         )
//                       }
//                     />
//                     {/* Delete button */}
//                     <button
//                       className="btn btn-danger btn-sm me-3"
//                       onClick={() =>
//                         setCartItems((prev) => prev.filter((ci) => ci.id !== item.id))
//                       }
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </li>
//               );
//             })}
//           </ul>

//           <div className="d-flex justify-content-between align-items-center">
//             <h5>Total: ₱{totalPrice.toFixed(2)}</h5>
//             <button
//               className="btn btn-primary"
//               onClick={handleProceed}
//               disabled={updateLoading}
//             >
//               {updateLoading && (
//                 <span
//                   className="spinner-border spinner-border-sm me-2"
//                   role="status"
//                 />
//               )}
//               Proceed to Confirmation
//             </button>
//           </div>
//         </>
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

// export default Cart;

import React, { useEffect, useState } from "react";
import { getCart, updateCartItemsAmounts, deleteCartItem } from "../api/api"; // Added deleteCartItem
import Modal from "../components/Modal";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [modal, setModal] = useState({ show: false, message: "" });
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleting, setDeleting] = useState(null); // Track which item is being deleted

  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const fetchCart = async () => {
      if (!user) return;

      try {
        const res = await getCart(user.id);
        if (res.success && Array.isArray(res.data)) {
          setCartItems(res.data);
        } else {
          setModal({ show: true, message: res.message || "Failed to load cart" });
        }
      } catch (err) {
        setModal({ show: true, message: err.message || "Failed to load cart" });
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [user]);

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = Number(item.coffee?.price) || 0;
    const amount = Number(item.amount) || 0;
    return sum + price * amount;
  }, 0);

  const handleProceed = async () => {
    if (!user) {
      setModal({ show: true, message: "You must be logged in to continue." });
      return;
    }

    if (cartItems.length === 0) {
      setModal({ show: true, message: "Your cart is empty." });
      return;
    }

    setUpdateLoading(true);
    try {
      const updatePayload = cartItems.map((item) => ({
        cart_id: item.id,
        amount: item.amount,
      }));

      const updateRes = await updateCartItemsAmounts(updatePayload);
      if (!updateRes.success) {
        setModal({ show: true, message: updateRes.message || "Failed to update cart amounts." });
        setUpdateLoading(false);
        return;
      }

      navigate("/confirmation", { state: { cartItems, totalPrice } });
    } catch (err) {
      setModal({ show: true, message: err.message || "Failed to proceed." });
    } finally {
      setUpdateLoading(false);
    }
  };

  // ✅ Delete item (API + local state)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    setDeleting(id);
    try {
      const res = await deleteCartItem(id);
      if (res.success) {
        setCartItems((prev) => prev.filter((ci) => ci.id !== id));
      } else {
        setModal({ show: true, message: res.message || "Failed to delete cart item." });
      }
    } catch (err) {
      setModal({ show: true, message: err.message || "Failed to delete cart item." });
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-2xl font-bold mb-4">{user?.name}'s Cart</h2>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item) => {
              const price = Number(item.coffee?.price) || 0;
              const amount = Number(item.amount) || 0;

              return (
                <li
                  key={item.id}
                  className="list-group-item d-flex align-items-center justify-content-between"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.coffee?.image_path || ""}
                      alt={item.coffee?.name}
                      className="me-3"
                      style={{ width: "60px", height: "60px", objectFit: "cover" }}
                      loading="lazy"
                    />
                    <div>
                      <h6 className="mb-1">{item.coffee?.name}</h6>
                      <p className="mb-0">₱{price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={amount}
                      className="form-control form-control-sm me-3 text-center"
                      style={{ width: "60px" }}
                      onChange={(e) =>
                        setCartItems((prev) =>
                          prev.map((ci) =>
                            ci.id === item.id
                              ? {
                                  ...ci,
                                  amount: Math.max(1, Math.min(10, Number(e.target.value))),
                                }
                              : ci
                          )
                        )
                      }
                    />

                    {/* ✅ Delete button now triggers backend delete */}
                    <button
                      className="btn btn-danger btn-sm me-3"
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting === item.id}
                    >
                      {deleting === item.id ? (
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                        />
                      ) : (
                        "Delete"
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="d-flex justify-content-between align-items-center">
            <h5>Total: ₱{totalPrice.toFixed(2)}</h5>
            <button
              className="btn btn-primary"
              onClick={handleProceed}
              disabled={updateLoading}
            >
              {updateLoading && (
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                />
              )}
              Proceed to Confirmation
            </button>
          </div>
        </>
      )}

      <Modal
        show={modal.show}
        title="Notification"
        message={modal.message}
        onClose={() => setModal({ show: false, message: "" })}
      />
    </div>
  );
};

export default Cart;
