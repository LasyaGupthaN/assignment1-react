import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">UserApp</h2>
      <ul className="nav-links">
        <li>Home</li>
        <li>Users</li>
        <li>About</li>
      </ul>
    </nav>
  );
}

export default Navbar;
