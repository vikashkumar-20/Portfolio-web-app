import { useState } from "react";
import "./Navbar.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "About Me", target: "about" },
    { label: "Project", target: "project" },
    { label: "Skills", target: "skills" },
    { label: "Experience", target: "experience" },
    { label: "Resume", target: "resume" }, 
    { label: "Contact", target: "contact" }
  ];

  const handleClick = (item) => {
    if (item.label === "Resume") {
      // ✅ Opens resume.pdf from public folder
      window.open("/resume.pdf", "_blank");
    } else {
      const section = document.getElementById(item.target);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  return (
    <nav className="nav-container">
      {/* Logo (show only on mobile) */}
      <h2 className="nav-logo">Portfolio</h2>

      {/* Mobile menu toggle */}
      <button 
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Links */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        {navItems.map((item, index) => (
          <div
            key={index}
            className="nav-items"
            onClick={() => handleClick(item)}
          >
            {item.label}
          </div>
        ))}
      </div>
    </nav>
  );
}
