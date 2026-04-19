import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

export default function Footer() {
  const sectionStyle = {
    flex: "1",
    minWidth: "220px",
  };

  const headingStyle = {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
  };

  const linkStyle = {
    color: "#cfd8dc",
    fontSize: "14px",
    marginBottom: "10px",
    cursor: "pointer",
    transition: "0.3s",
  };

  const navigate = useNavigate();

  const iconBox = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <footer
      style={{
        background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C)",
        color: "#fff",
        padding: "60px 20px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "space-between",
        }}
      >
        {/* About */}
        <div style={sectionStyle}>
          <h2 style={{ fontSize: "22px", fontWeight: "700" }}>Shanti Dental</h2>
          <p style={{ ...linkStyle, lineHeight: "1.7", marginTop: "10px" }}>
            A Super Speciality Dental Clinic providing modern, advanced dental
            treatments with experienced doctors since 2010.
          </p>

          <div style={{ display: "flex", gap: "12px", marginTop: "15px" }}>
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
              (Icon, i) => (
                <div
                  key={i}
                  style={iconBox}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#E74C3C")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.08)")
                  }
                >
                  <Icon size={16} />
                </div>
              ),
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div style={sectionStyle}>
          <h3 style={headingStyle}>Quick Links</h3>

          {[
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
            { name: "Services", path: "/services" },
            { name: "Our Doctors", path: "/doctors" },
            { name: "Contact", path: "/contact" },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.path}
              style={{
                ...linkStyle,
                display: "block",
                textDecoration: "none",
              }}
              onMouseOver={(e) => (e.target.style.color = "#E74C3C")}
              onMouseOut={(e) => (e.target.style.color = "#cfd8dc")}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Services */}
        <div style={sectionStyle}>
          <h3 style={headingStyle}>Our Services</h3>
          {[
            "Orthodontic Treatment",
            "Cosmetic Dentistry",
            "Root Canal Treatment",
            "Dental Implants",
            "Teeth Whitening",
            "Child Dental Care",
          ].map((item, i) => (
            <p
              key={i}
              style={{ ...linkStyle, cursor: "pointer" }}
              onClick={() => navigate("/services")}
              onMouseEnter={(e) => (e.target.style.color = "#E74C3C")}
              onMouseLeave={(e) => (e.target.style.color = "")}
            >
              {item}
            </p>
          ))}
        </div>

        {/* Contact */}
        <div style={sectionStyle}>
          <h3 style={headingStyle}>Contact Info</h3>
          <p style={linkStyle}>
            Danapur Khagaul Road <br />
            Vijay Singh Yadav Path <br />
            Patna - 801105
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Phone size={16} color="#fff" />
              <p style={{ margin: 0 }}>9555140253</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Mail size={16} color="#fff" />
              <p style={{ margin: 0 }}>drpranaykumar2015@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          marginTop: "40px",
          paddingTop: "15px",
          textAlign: "center",
          color: "#fff",
          fontSize: "14px",
        }}
      >
        © {new Date().getFullYear()} Shanti Multispeciality Dental Centre.
        Developed by{" "}
        <a
          href="https://maajankiwebtech.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#6a1b9a",
            textDecoration: "none",
            fontWeight: 900,
          }}
          onMouseEnter={(e) => (e.target.style.textDecoration = "underline")}
          onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
        >
          Maajanki Web Tech.
        </a>{" "}
        All rights reserved.
      </div>
    </footer>
  );
}
