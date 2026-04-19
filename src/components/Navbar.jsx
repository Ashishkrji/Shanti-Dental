import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Our Team", path: "/team" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg fixed-top shadow-sm"
      style={{
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255,255,255,0.9)",
      }}
    >
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/logo.jpg"
            alt="logo"
            width="50"
            height="50"
            className="me-2"
          />
          <div>
            <h5 className="mb-0 fw-bold text-dark">Shanti Dental</h5>
            <small style={{ color: "#E74C3C" }}>Multispeciality Centre</small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4">
            {navItems.map((item, index) => (
              <li className="nav-item" key={index}>
                <Link
                  to={item.path}
                  className="nav-link"
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    position: "relative",
                    fontWeight: "500",
                    color: hovered === index ? "#E74C3C" : "#333",
                    transition: "all 0.3s ease",
                  }}
                >
                  {item.name}

                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: "2px",
                      width: hovered === index ? "100%" : "0%",
                      backgroundColor: "#E74C3C",
                      transition: "0.3s ease",
                    }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/"
            className="btn rounded-pill px-4"
            style={{
              backgroundColor: "#E74C3C",
              color: "#fff",
              fontWeight: "600",
              display: "inline-block",
              transition: "all 0.3s ease",
              transform: hovered === "btn" ? "translateY(-2px)" : "none",
              boxShadow:
                hovered === "btn"
                  ? "0 6px 20px rgba(231,76,60,0.3)"
                  : "0 3px 10px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={() => setHovered("btn")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              setTimeout(() => {
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                });
              }, 100);
            }}
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </nav>
  );
}
