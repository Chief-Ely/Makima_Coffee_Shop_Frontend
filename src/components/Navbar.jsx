import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false); // triggers re-render
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">☕ Maki's Coffee Shop</Link>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            {!isLoggedIn ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>

                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
              </>
            )
              : (
                <li className="nav-item">
                  {/* <button onClick={handleLogout} className="btn btn-danger ms-2">Logout</button> */}
                </li>
              )
            }

            {isLoggedIn && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/home">Home</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/shopping">Shopping</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/cart">Cart</Link></li>
              </>
            )}
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <button onClick={handleLogout} className="btn btn-danger ms-2">Logout</button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
