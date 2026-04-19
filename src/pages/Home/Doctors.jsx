import { useState } from "react";
import { Award, Stethoscope, GraduationCap } from "lucide-react";
import { C, F, doctors } from "./constants";
import { anim, useInView } from "./utils";
import { useNavigate } from "react-router-dom";

// ─── DoctorCard ──────────────────────────────────────────────
function DoctorCard({ doctor, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate(); // <-- add this

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...(inView
          ? {
              animation: `scaleIn 0.55s cubic-bezier(0.22,1,0.36,1) both`,
              animationDelay: `${index * 0.1}s`,
            }
          : { opacity: 0 }),
        background: C.white,
        borderRadius: 24,
        overflow: "hidden",
        border: `1.5px solid ${C.cardBorder}`,
        boxShadow: hovered
          ? "0 24px 60px rgba(30,42,56,.2)"
          : "0 4px 20px rgba(30,42,56,.08)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        transition: "box-shadow .3s, transform .3s",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Photo */}
      <div
        style={{
          position: "relative",
          height: 280,
          overflow: "hidden",
          background: "#e5e7eb",
        }}
      >
        <img
          src={doctor.image}
          alt={doctor.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform .4s",
          }}
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&size=400&background=1E2A38&color=ffffff&font-size=0.35`;
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(30,42,56,.4) 0%, transparent 55%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: C.red,
            color: C.white,
            padding: "6px 14px",
            borderRadius: 50,
            fontSize: ".78rem",
            fontWeight: 700,
            letterSpacing: ".3px",
          }}
        >
          {doctor.specialty}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          padding: "24px 24px 28px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontFamily: F.playfair,
            fontSize: "1.25rem",
            fontWeight: 800,
            color: C.navyLight,
            marginBottom: 8,
          }}
        >
          {doctor.name}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <GraduationCap
            size={16}
            color={C.red}
            style={{ marginTop: 2, flexShrink: 0 }}
          />
          <span style={{ fontSize: ".85rem", color: C.gray, fontWeight: 500 }}>
            {doctor.qualification}
          </span>
        </div>

        <p
          style={{
            fontSize: ".88rem",
            color: C.gray,
            lineHeight: 1.7,
            marginBottom: 20,
            flex: 1,
          }}
        >
          {doctor.description}
        </p>

        {/* Badges */}
        <div
          style={{
            display: "flex",
            gap: 16,
            paddingTop: 16,
            borderTop: `1px solid ${C.cardBorder}`,
            marginBottom: 20,
          }}
        >
          {[
            { label: "Certified", Icon: Award },
            { label: "Experienced", Icon: Stethoscope },
          ].map((item, i) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 6 }}
              >
                <IconComponent size={15} color={C.red} />
                <span style={{ fontSize: ".8rem", color: C.gray }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => navigate("/team")}
          style={{
            width: "100%",
            background: hovered ? "#c0392b" : C.red,
            color: C.white,
            border: "none",
            padding: "12px 0",
            borderRadius: 12,
            fontFamily: F.dm,
            fontSize: ".95rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background .2s",
            letterSpacing: ".2px",
          }}
        >
          View Profile
        </button>
      </div>
    </div>
  );
}

// ─── Doctors Section ─────────────────────────────────────────
export default function Doctors() {
  const [doctorsRef, doctorsVisible] = useInView(0.05);

  return (
    <section
      id="doctors"
      ref={doctorsRef}
      style={{ background: C.white, padding: "100px 48px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 72,
            ...(doctorsVisible ? anim("fadeUp", 0) : { opacity: 0 }),
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: C.redBg,
              color: C.red,
              fontSize: ".83rem",
              fontWeight: 600,
              padding: "7px 18px",
              borderRadius: 50,
              marginBottom: 20,
            }}
          >
            <Stethoscope size={14} /> Meet Our Specialists
          </div>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2rem,3.5vw,3rem)",
              fontWeight: 800,
              color: C.navyLight,
              marginBottom: 14,
            }}
          >
            Our Doctors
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
            Meet our team of experienced and qualified dental professionals
            dedicated to your smile.
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 32,
          }}
        >
          {doctors.map((doc, i) => (
            <DoctorCard
              key={i}
              doctor={doc}
              index={i}
              inView={doctorsVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
