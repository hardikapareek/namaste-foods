import React, { useState } from "react";
import { LOGO_URL, BRAND_NAME } from "../utils/constants";

const Header = ({ view, cartCount, onNavigate }) => {
  // useState gives us a piece of state (btnNameReact) and a setter function.
  // Calling the setter triggers a re-render - React's reconciliation
  // diffs the new virtual DOM against the old one and patches only what
  // changed (here, just the button's text), not the whole page.
  const [btnNameReact, setBtnNameReact] = useState("Login");

  const navItem = (label, target) => (
    <li className={view === target ? "active" : ""} onClick={() => onNavigate(target)}>
      {label}
    </li>
  );

  return (
    <header className="header">
      <button
        type="button"
        className="logo-container"
        onClick={() => onNavigate("home")}
        aria-label="Go to home page"
      >
        <img className="logo" src={LOGO_URL} alt="logo" />
        <span className="brand-name">{BRAND_NAME}</span>
      </button>
      <div className="nav-items">
        <ul>
          {navItem("Home", "home")}
          {navItem("About Us", "about")}
          {navItem("Contact Us", "contact")}
          <li
            className={`cart-nav ${view === "cart" ? "active" : ""}`}
            onClick={() => onNavigate("cart")}
          >
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </li>
          <li>
            <button
              className={`login-btn ${btnNameReact === "Logout" ? "logged-in" : ""}`}
              onClick={() =>
                setBtnNameReact(btnNameReact === "Login" ? "Logout" : "Login")
              }
            >
              {btnNameReact}
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
