import { useState } from "react";
import { C, F, contactInfo } from "./constants";
import { anim, useInView } from "./utils";

export default function Contact() {
  const [contactRef, contactVisible] = useInView(0.1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    address: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `New Appointment Request

    Name: ${formData.name}
    Phone: ${formData.phone}
    Service: ${formData.service}
    Date: ${formData.date}
    Address: ${formData.address}`;

    window.open(
      `https://wa.me/919555140253?text=${encodeURIComponent(message)}`,
    );
  };

  return (
    <section
      id="contact"
      ref={contactRef}
      style={{ background: C.white, padding: "100px 48px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* ── Heading ── */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 72,
            ...(contactVisible ? anim("fadeUp", 0) : { opacity: 0 }),
          }}
        >
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2rem,3.5vw,3rem)",
              fontWeight: 800,
              color: C.navyLight,
              marginBottom: 14,
            }}
          >
            Contact Us
          </h2>
          <div
            style={{
              width: 72,
              height: 4,
              background: C.red,
              borderRadius: 2,
              margin: "0 auto 20px",
            }}
          />
          <p
            style={{
              fontSize: "1.05rem",
              color: C.gray,
              maxWidth: 600,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Get in touch with us for appointments and inquiries
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "start",
          }}
        >
          {/* ── Contact Info Cards ── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              ...(contactVisible ? anim("fadeLeft", 0.1) : { opacity: 0 }),
            }}
          >
            {contactInfo.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  style={{
                    background: C.cardBg,
                    borderRadius: 20,
                    padding: "24px",
                    border: `1px solid ${C.cardBorder}`,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    transition: "box-shadow .25s, transform .25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(30,42,56,.1)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.transform = "";
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: C.redBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={22} color={C.red} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: ".9rem",
                        fontWeight: 700,
                        color: C.navyLight,
                        marginBottom: 6,
                      }}
                    >
                      {item.title}
                    </div>
                    {item.link ? (
                      <a
                        href={item.link}
                        style={{
                          color: C.gray,
                          fontSize: ".9rem",
                          textDecoration: "none",
                          transition: "color .2s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = C.red)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = C.gray)
                        }
                      >
                        {item.content}
                      </a>
                    ) : (
                      <>
                        <p style={{ color: C.gray, fontSize: ".9rem" }}>
                          {item.content}
                        </p>
                        {item.content2 && (
                          <p style={{ color: C.gray, fontSize: ".9rem" }}>
                            {item.content2}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Appointment Form ── */}
          <div
            style={{
              background: C.white,
              borderRadius: 28,
              padding: "40px 36px",
              border: `1.5px solid ${C.cardBorder}`,
              boxShadow: "0 16px 60px rgba(30,42,56,.1)",
              ...(contactVisible ? anim("fadeRight", 0.2) : { opacity: 0 }),
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h3
                style={{
                  fontFamily: F.playfair,
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: C.navyLight,
                  marginBottom: 8,
                }}
              >
                Book an Appointment
              </h3>
              <p style={{ color: C.gray, fontSize: ".9rem" }}>
                Fill out the form and we'll get back to you
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              {/* Full Name */}
              <div>
                <label
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 600,
                    color: C.navyLight,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 600,
                    color: C.navyLight,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 9555140253"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>

              {/* Service */}
              <div>
                <label
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 600,
                    color: C.navyLight,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Select Service
                </label>
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  required
                >
                  <option value="" disabled>
                    Choose a service
                  </option>
                  <option value="orthodontics">Orthodontic Treatment</option>
                  <option value="cosmetic">Cosmetic Dentistry</option>
                  <option value="root-canal">Root Canal Treatment</option>
                  <option value="extraction">Wisdom Tooth Extraction</option>
                  <option value="implants">Dental Implants</option>
                  <option value="cleft">Cleft Lip & Palate</option>
                  <option value="jaw-fracture">Jaw Fracture Treatment</option>
                  <option value="laser">Laser Dentistry</option>
                  <option value="prosthetic">Prosthetic Dentistry</option>
                  <option value="teeth-whitening">Teeth Whitening</option>
                  <option value="child-care">Child Dental Care</option>
                  <option value="full-mouth-reconstruction">
                    Full Mouth Reconstruction
                  </option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 600,
                    color: C.navyLight,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  required
                />
              </div>

              {/* Address */}
              <div>
                <label
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 600,
                    color: C.navyLight,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Address
                </label>
                <textarea
                  placeholder="Enter your full address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  required
                  rows={3}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${C.cardBorder}`,
                    fontFamily: F.dm,
                    fontSize: ".9rem",
                    resize: "none",
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  background: C.red,
                  color: C.white,
                  border: "none",
                  padding: "14px 0",
                  borderRadius: 14,
                  fontFamily: F.dm,
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  marginTop: 4,
                  boxShadow: "0 4px 16px rgba(231,76,60,.35)",
                  transition: "background .2s, transform .2s, box-shadow .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#c0392b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(231,76,60,.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = C.red;
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow =
                    "0 4px 16px rgba(231,76,60,.35)";
                }}
              >
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
