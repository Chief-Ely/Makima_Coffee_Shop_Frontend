import axios from "axios";

// Change this when moving to production
const baseURL = "https://makimacoffeeshop-production.up.railway.app/api";
// const baseURL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
});

// Auth
// export const loginUser = async (email, password) => {
//   try {
//     const res = await api.post("/login", { email, password });
//     return res.data;
//   } catch (err) {
//     throw err.response?.data || { message: "Server error" };
//   }
// };
// Auth
export const loginUser = async (email, password) => {
  try {
    const res = await api.post("/login", { email, password });
    return res.data; // Successful response (200)
  } catch (err) {
    //  Handle backend 401 (Invalid credentials)
    if (err.response && err.response.status === 401) {
      return {
        success: false,
        message: err.response.data.message || "Invalid credentials",
      };
    }

    // Handle network/server crash
    return {
      success: false,
      message: "Server crashed or unavailable. Please try again later.",
    };
  }
};


export const registerUser = async (name, email, password) => {
  try {
    const res = await api.post("/register", { name, email, password });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Server error" };
  }
};

// Coffee
export const getCoffees = async () => {
  try {
    const res = await api.get("/coffee");
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to fetch coffees" };
  }
};

// Cart
// 1️⃣ Get all cart items for a user
export const getCart = async (userId) => {
  try {
    const res = await api.get("/cart", { params: { user_id: userId } });
    return res.data;
  } catch (err) {
    return { success: false, message: err.message || "Failed to fetch cart" };
  }
};

// API function for checkout
export const checkoutCart = async (userId) => {
  const response = await fetch(`${baseURL}/cart/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId })
  });
  return response.json();
};




// Update multiple cart items amounts in one request
export const updateCartItemsAmounts = async (items) => {
  try {
    const res = await api.put("/cart/amounts", { items });
    return res.data;
  } catch (err) {
    return { success: false, message: err.response?.data?.message || err.message };
  }
};


export const addToCart = async (data) => {
  try {
    const res = await api.post("/cart", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to add to cart" };
  }
};

export const deleteCartItem = async (id) => {
  try {
    const res = await api.delete(`/cart/${id}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to delete cart item" };
  }
};

export default api;
