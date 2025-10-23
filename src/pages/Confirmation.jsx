import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { checkoutCart } from "../api/api";
import Modal from "../components/Modal";
import { useNavigate } from "react-router-dom";


const Confirmation = () => {
    const location = useLocation();
    const { cartItems, totalPrice } = location.state || { cartItems: [], totalPrice: 0 };
    const [address, setAddress] = useState("");
    const [contact, setContact] = useState("");
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState({ show: false, message: "" });
    const [showToast, setShowToast] = useState(false);
    const navigate = useNavigate();


    const user = JSON.parse(localStorage.getItem("user"));
    const handleConfirm = async () => {
        if (!address || !contact) {
            setModal({ show: true, message: "Please fill in your address and contact number." });
            return;
        }

        setLoading(true);
        try {
            const res = await checkoutCart(user.id); // send user ID
            if (res.success) {
                setShowToast(true); // show success toast

                // Redirect to home after 2 seconds
                setTimeout(() => {
                    navigate("/home");
                }, 2000);
            } else {
                setModal({ show: true, message: res.message || "Checkout failed." });
            }
        } catch (err) {
            setModal({ show: true, message: err.message || "Checkout failed." });
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="container py-4">
            <h2 className="mb-4">Order Confirmation</h2>

            <div className="mb-3">
                <label className="form-label">Address</label>
                <input
                    type="text"
                    className="form-control"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Contact Number</label>
                <input
                    type="text"
                    className="form-control"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                />
            </div>

            <h5 className="mt-4">Order Summary</h5>
            <ul className="list-group mb-3">
                {cartItems.map((item) => (
                    <li key={item.id} className="list-group-item d-flex justify-content-between">
                        <span>{item.coffee?.name} x {item.amount}</span>
                        <span>₱{(item.coffee?.price * item.amount).toFixed(2)}</span>
                    </li>
                ))}
            </ul>

            <h5>Total: ₱{totalPrice.toFixed(2)}</h5>

            <button
                className="btn btn-primary mt-3"
                onClick={handleConfirm}
                disabled={loading}
            >
                {loading && <span className="spinner-border spinner-border-sm me-2" role="status" />}
                Confirm Order
            </button>

            <div
                className="position-fixed bottom-0 end-0 p-3"
                style={{ zIndex: 11 }}
            >
                <div
                    className={`toast align-items-center text-bg-success border-0 ${showToast ? "show" : ""}`}
                    role="alert"
                    aria-live="assertive"
                    aria-atomic="true"
                >
                    <div className="d-flex">
                        <div className="toast-body">
                            Checkout successful!
                        </div>
                        <button
                            type="button"
                            className="btn-close btn-close-white me-2 m-auto"
                            onClick={() => setShowToast(false)}
                        ></button>
                    </div>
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

export default Confirmation;
