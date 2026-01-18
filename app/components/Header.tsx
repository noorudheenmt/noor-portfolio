"use client";
import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on scroll
  useEffect(() => {
    const handleScroll = () => setMenuOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["home", "about", "skills", "work", "contact"];

  return (
    <header className="l-header">
      <nav className="nav bd-grid">
        <div>
          <a href="#home" className="nav__logo">
            N O O R
          </a>
        </div>

        <div className={`nav__menu ${menuOpen ? "show" : ""}`} id="nav-menu">
          <ul className="nav__list">
            {menuItems.map((item) => (
              <li className="nav__item" key={item}>
                <a
                  href={`#${item}`}
                  className="nav__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav__toggle" id="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars size={24} />
        </div>
      </nav>
    </header>
  );
}
