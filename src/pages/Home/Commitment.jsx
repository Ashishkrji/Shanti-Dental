import { CheckCircle2, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { C, F, features } from "./constants";
import { anim, useInView } from "./utils";

export default function Commitment() {
  const [commitRef, commitVisible] = useInView(0.1);

  return (
    <section
      id="commitment"
      ref={commitRef}
      style={{
        background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C",
        padding: "100px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative glows */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: -60,
          width: 340,
          height: 340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(231,76,60,.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          right: -60,
          width: 340,
          height: 340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        {/* ── LEFT — Image ── */}
        <div
          style={{
            position: "relative",
            ...(commitVisible ? anim("fadeLeft", 0) : { opacity: 0 }),
          }}
        >
          <div
            style={{
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: "0 32px 80px rgba(0,0,0,.5)",
            }}
          >
            <img
              src="https://media.istockphoto.com/id/648413642/photo/dental-center.jpg?s=612x612&w=0&k=20&c=Rmf-7phj9C824IW0Z0FHPKOggby0Uqc8CeczTCRbABc="
              alt="Dental Clinic Equipment"
              style={{
                width: "100%",
                height: 520,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Glass rating card */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              left: 24,
              background: "rgba(255,255,255,.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,.2)",
              borderRadius: 20,
              padding: "18px 24px",
              boxShadow: "0 8px 32px rgba(0,0,0,.3)",
            }}
          >
            <div
              style={{
                fontSize: ".82rem",
                color: "rgba(255,255,255,.8)",
                fontWeight: 600,
                marginBottom: 8,
                letterSpacing: ".3px",
              }}
            >
              Google Rating
            </div>
            <div style={{ display: "flex", gap: 3, marginBottom: 6 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} color="#facc15" fill="#facc15" />
              ))}
            </div>
            <div
              style={{
                fontSize: "1.3rem",
                fontWeight: 800,
                color: C.white,
                fontFamily: F.playfair,
              }}
            >
              5.0{" "}
              <span
                style={{
                  fontSize: ".85rem",
                  fontWeight: 500,
                  color: "rgba(255,255,255,.65)",
                }}
              >
                (500+ reviews)
              </span>
            </div>
          </div>
        </div>

        {/* ── RIGHT — Content ── */}
        <div style={commitVisible ? anim("fadeRight", 0.15) : { opacity: 0 }}>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2rem,3.2vw,2.8rem)",
              fontWeight: 800,
              color: C.white,
              lineHeight: 1.2,
              marginBottom: 20,
            }}
          >
            We Deliver <span style={{ color: C.red }}>Exceptional</span> Dental
            Care
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,.65)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              marginBottom: 36,
            }}
          >
            Experience world-class dental treatments with cutting-edge
            technology and a team of highly skilled professionals dedicated to
            your comfort and long-term oral health.
          </p>

          {/* Features grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 40,
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                style={{
                  ...(commitVisible
                    ? {
                        animation: `scaleIn 0.45s ease both`,
                        animationDelay: `${0.2 + i * 0.07}s`,
                      }
                    : { opacity: 0 }),
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(255,255,255,.05)",
                  border: "1px solid rgba(255,255,255,.1)",
                  borderRadius: 12,
                  padding: "12px 16px",
                }}
              >
                <CheckCircle2
                  size={16}
                  color={C.red}
                  style={{ flexShrink: 0 }}
                />
                <span
                  style={{ color: "rgba(255,255,255,.8)", fontSize: ".875rem" }}
                >
                  {f}
                </span>
              </div>
            ))}
          </div>

          {/* ── CTA Buttons ── */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {/* About Us link */}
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
                boxShadow: "0 4px 18px rgba(231,76,60,.45)",
                transition: "transform .2s, box-shadow .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 28px rgba(231,76,60,.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow =
                  "0 4px 18px rgba(231,76,60,.45)";
              }}
            >
              About Us <ArrowRight size={14} />
            </Link>

            {/* Services link */}
            <Link
              to="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                border: "1.8px solid rgba(255,255,255,.35)",
                color: C.white,
                background: "transparent",
                padding: "13px 28px",
                borderRadius: 50,
                fontFamily: F.dm,
                fontSize: ".95rem",
                fontWeight: 600,
                textDecoration: "none",
                transition: "background .2s, border-color .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,.1)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.35)";
              }}
            >
              View Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
