import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Shopping from "./pages/Shopping";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Confirmation from "./pages/Confirmation";
import Landing from "./pages/Landing";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("user"));

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        <Route path="/" element={<Landing />} />
        
        <Route
          path="/login"
          element={!isLoggedIn ? <Login setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} /> : <Navigate to="/home" />}
        />
        <Route
          path="/register"
          element={!isLoggedIn ? <Register setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/home" />}
        />

        <Route
          path="/home"
          element={<ProtectedRoute isLoggedIn={isLoggedIn}><Home /></ProtectedRoute>}
        />
        <Route
          path="/shopping"
          element={<ProtectedRoute isLoggedIn={isLoggedIn}><Shopping /></ProtectedRoute>}
        />
        <Route
          path="/cart"
          element={<ProtectedRoute isLoggedIn={isLoggedIn}><Cart /></ProtectedRoute>}
        />

        <Route
          path="/confirmation"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Confirmation />
            </ProtectedRoute>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/login"} />} />
      </Routes>
    </Router>
  );
}
