import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <img src="/thesoftwarehub-logo.svg" alt="Thesoftwarehub Logo" />

        <ul className="nav-links">
          <li>About</li>
          <li>Services</li>
          <li>Work</li>
          <li>Products</li>
        </ul>

        <button className="nav-button desktop-button">Get an Estimate</button>
        <button className="menu-button" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <RxCross2 /> : <RxHamburgerMenu />}
        </button>
      </div>

      {/*Mobile Menu*/}

      <ul className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <li>About</li>
        <li>Services</li>
        <li>Work</li>
        <li>Products</li>
        <button className="nav-button">Get an Estimate</button>
      </ul>
    </nav>
  );
}

export default Navbar;
