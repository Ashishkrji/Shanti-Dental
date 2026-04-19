import { Award, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { C, F, aboutStats } from "./constants";
import { anim, CountUp, useInView } from "./utils";

export default function About() {
  const [aboutRef, aboutVisible] = useInView();

  return (
    <section
      id="about"
      ref={aboutRef}
      style={{ background: C.white, padding: "96px 48px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* ── Heading ── */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 72,
            ...(aboutVisible ? anim("fadeUp", 0) : { opacity: 0 }),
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
            About Us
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
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Shanti Multispeciality Dental Centre is a modern dental clinic
            offering advanced and specialized dental treatments with experienced
            doctors and the latest technology.
          </p>
        </div>

        {/* ── Two-column content ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
            marginBottom: 72,
          }}
        >
          {/* Clinic image */}
          <div
            style={{
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: "0 24px 64px rgba(30,42,56,.15)",
              ...(aboutVisible ? anim("fadeLeft", 0.1) : { opacity: 0 }),
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1762625570087-6d98fca29531?q=80&w=1080"
              alt="Modern Dental Clinic"
              style={{
                width: "100%",
                height: 420,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Text content */}
          <div style={aboutVisible ? anim("fadeRight", 0.2) : { opacity: 0 }}>
            <h3
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.6rem,2.5vw,2.1rem)",
                fontWeight: 800,
                color: C.navyLight,
                marginBottom: 20,
                lineHeight: 1.25,
              }}
            >
              Your Trusted Partner
              <br />
              in Dental Health
            </h3>

            <p
              style={{
                color: C.gray,
                lineHeight: 1.8,
                fontSize: "1rem",
                marginBottom: 16,
              }}
            >
              Since 2010, we have been committed to providing exceptional dental
              care to our community. Our state-of-the-art facility is equipped
              with the latest dental technology, ensuring you receive the most
              advanced treatments available.
            </p>
            <p
              style={{
                color: C.gray,
                lineHeight: 1.8,
                fontSize: "1rem",
                marginBottom: 20,
              }}
            >
              Our team of highly qualified specialists creates personalized
              treatment plans for your unique dental needs — from routine
              check-ups to complex procedures.
            </p>

            {/* Checklist */}
            {[
              "Advanced digital X-rays & 3D imaging",
              "Painless anaesthesia techniques",
              "ISO-certified sterilisation protocols",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <CheckCircle2
                  size={18}
                  color={C.red}
                  style={{ flexShrink: 0 }}
                />
                <span style={{ color: C.gray, fontSize: ".95rem" }}>
                  {item}
                </span>
              </div>
            ))}

            {/* Certification badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 24px",
                borderRadius: 16,
                background: C.cardBg,
                border: `1px solid ${C.cardBorder}`,
                margin: "24px 0 28px",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: C.redBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Award size={26} color={C.red} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: ".95rem",
                    fontWeight: 700,
                    color: C.navyLight,
                    marginBottom: 3,
                  }}
                >
                  Certified Excellence
                </div>
                <div style={{ fontSize: ".82rem", color: C.lightGray }}>
                  Accredited &amp; Licensed Professionals
                </div>
              </div>
            </div>

            {/* ── Learn More → /about ── */}
            <Link
              to="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.red,
                color: C.white,
                padding: "14px 28px",
                borderRadius: 50,
                fontFamily: F.dm,
                fontSize: ".95rem",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(231,76,60,.3)",
                transition: "transform .2s, box-shadow .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(231,76,60,.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(231,76,60,.3)";
              }}
            >
              Learn More About Us <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* ── Stats grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 24,
            ...(aboutVisible ? anim("fadeUp", 0.3) : { opacity: 0 }),
          }}
        >
          {aboutStats.map((s, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "32px 20px",
                borderRadius: 20,
                background: C.cardBg,
                border: `1px solid ${C.cardBorder}`,
                transition: "transform .25s, box-shadow .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 32px rgba(30,42,56,.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: C.redBg,
                  fontSize: "1.6rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontFamily: F.playfair,
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: C.navyLight,
                  marginBottom: 6,
                  lineHeight: 1,
                }}
              >
                {aboutVisible ? <CountUp target={s.value} /> : s.value}
              </div>
              <div
                style={{
                  fontSize: ".85rem",
                  color: C.lightGray,
                  fontWeight: 500,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
