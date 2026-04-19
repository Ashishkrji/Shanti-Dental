import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { C, F, services } from "./constants";
import { anim, useInView } from "./Utils";

// ─── ServiceCard ─────────────────────────────────────────────
function ServiceCard({ service, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const SvcIcon = service.icon;

  return (
    <Link
      to="/services"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        textDecoration: "none",
        ...(inView
          ? { animation: `scaleIn 0.5s cubic-bezier(0.22,1,0.36,1) both`, animationDelay: `${index * 0.055}s` }
          : { opacity: 0 }),
        background: hovered ? `linear-gradient(135deg, ${C.navyLight} 0%, #090178 100%)` : C.navy,
        borderRadius: 22,
        padding: "28px 24px",
        border: `1.5px solid ${hovered ? "transparent" : C.cardBorder}`,
        boxShadow: hovered ? "0 20px 60px rgba(9, 168, 57, 0.28)" : "0 2px 16px rgba(30,42,56,.07)",
        cursor: "pointer",
        transition: "background .35s, box-shadow .35s, transform .25s, border-color .3s",
        transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)",
        position: "relative",
        overflow: "hidden",
        display: "block",
      }}
    >
      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: hovered ? "rgba(231,76,60,.12)" : "rgba(231,76,60,.05)",
          transition: "background .35s",
          pointerEvents: "none",
        }}
      />

      {/* Tag pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          fontSize: ".7rem",
          fontWeight: 700,
          letterSpacing: ".5px",
          textTransform: "uppercase",
          color: C.red,
          background: hovered ? "rgba(231,76,60,.15)" : C.redBg,
          padding: "4px 12px",
          borderRadius: 50,
          marginBottom: 18,
          transition: "background .3s",
        }}
      >
        {service.tag}
      </div>

      {/* Icon */}
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 16,
          background: hovered ? "rgba(231,76,60,.2)" : C.redBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
          transition: "background .35s",
        }}
      >
        <SvcIcon
          size={26}
          color={C.red}
          style={{ transition: "transform .3s", transform: hovered ? "scale(1.15)" : "scale(1)" }}
        />
      </div>

      <h3
        style={{
          fontFamily: F.playfair,
          fontSize: "1.08rem",
          fontWeight: 700,
          color: hovered ? C.white : C.navyLight,
          marginBottom: 10,
          lineHeight: 1.3,
          transition: "color .3s",
        }}
      >
        {service.title}
      </h3>

      <p
        style={{
          color: hovered ? "rgba(255,255,255,.7)" : C.gray,
          fontSize: ".875rem",
          lineHeight: 1.7,
          transition: "color .3s",
        }}
      >
        {service.description}
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          marginTop: 18,
          color: hovered ? C.red : C.lightGray,
          fontSize: ".82rem",
          fontWeight: 600,
          transition: "color .3s",
        }}
      >
        Learn More
        <ArrowRight
          size={14}
          style={{
            transform: hovered ? "translateX(4px)" : "translateX(0)",
            transition: "transform .3s",
          }}
        />
      </div>
    </Link>
  );
}

// ─── Services Section ─────────────────────────────────────────
export default function Services() {
  const [servicesRef, servicesVisible] = useInView(0.05);

  return (
    <section
      id="services"
      ref={servicesRef}
      style={{
        background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C",
        padding: "100px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute", top: -80, right: -80, width: 400, height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #E74C3C 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute", bottom: -60, left: -60, width: 300, height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, #070092ac 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>

        {/* Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 72,
            ...(servicesVisible ? anim("fadeUp", 0) : { opacity: 0 }),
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
            <Sparkles size={14} /> Comprehensive Dental Care
          </div>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2rem,3.5vw,3rem)",
              fontWeight: 800,
              color: C.white,
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Our Services
          </h2>
          <div
            style={{ width: 72, height: 4, background: C.red, borderRadius: 2, margin: "0 auto 20px" }}
          />
          <p
            style={{ fontSize: "1.05rem", color: C.gray, maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}
          >
            Comprehensive dental care solutions tailored to your unique needs —
            from prevention to complex reconstruction.
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((svc, i) => (
            <ServiceCard key={i} service={svc} index={i} inView={servicesVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}