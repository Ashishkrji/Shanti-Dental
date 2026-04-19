import { Smile, Award, ArrowRight } from "lucide-react";
import { C, F, heroStats, waMessage } from "./constants";
import { anim, CountUp } from "./utils";

export default function Hero({ visible }) {
  return (
    <section id="home" style={{ background: C.bg, paddingTop: 80 }}>
      <main
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "72px 48px 64px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        {/* ── LEFT ── */}
        <div style={visible ? anim("fadeLeft", 0) : { opacity: 0 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: C.redBg,
              color: C.red,
              fontSize: ".83rem",
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: 50,
              marginBottom: 24,
            }}
          >
            <Award size={15} /> Smile Keepers Since 2010
          </div>

          <h1
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2.4rem,4vw,3.4rem)",
              fontWeight: 800,
              color: C.navyLight,
              lineHeight: 1.17,
              marginBottom: 20,
              letterSpacing: "-.5px",
            }}
          >
            Shanti Multispeciality
            <br />
            <span style={{ color: C.red, position: "relative", display: "inline-block" }}>
              Dental Centre
              <span
                style={{
                  position: "absolute",
                  bottom: 2,
                  left: 0,
                  width: "100%",
                  height: 3,
                  background: C.red,
                  borderRadius: 2,
                  opacity: 0.35,
                  display: "block",
                }}
              />
            </span>
          </h1>

          <p
            style={{
              color: C.gray,
              fontSize: "1.05rem",
              lineHeight: 1.75,
              marginBottom: 36,
              maxWidth: 440,
            }}
          >
            Modern dental care with advanced technology and experienced doctors —
            because every smile deserves the best.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <a
              href={`https://wa.me/919555140253?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#25D366",
                color: C.white,
                padding: "14px 26px",
                borderRadius: 50,
                fontFamily: F.dm,
                fontSize: ".95rem",
                fontWeight: 600,
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(37,211,102,.35)",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Now
            </a>

            <button
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                border: `1.8px solid ${C.navyLight}`,
                color: C.navyLight,
                background: "transparent",
                padding: "13px 26px",
                borderRadius: 50,
                fontFamily: F.dm,
                fontSize: ".95rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "background .2s, color .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = C.navyLight;
                e.currentTarget.style.color = C.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = C.navyLight;
              }}
            >
              View Services <ArrowRight size={14} />
            </button>
          </div>

          {/* Trust Row */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 32 }}>
            <div style={{ display: "flex" }}>
              {["women/11", "men/32", "women/44", "men/17"].map((s, i) => (
                <img
                  key={i}
                  src={`https://randomuser.me/api/portraits/${s}.jpg`}
                  alt="patient"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `2px solid ${C.white}`,
                    marginLeft: i === 0 ? 0 : -10,
                    objectFit: "cover",
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: ".82rem", color: C.lightGray, lineHeight: 1.5 }}>
              <strong style={{ color: C.navyLight, display: "block", fontSize: ".9rem" }}>
                10,000+ Happy Patients
              </strong>
              Trusted by families across the city
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div style={{ ...(visible ? anim("fadeRight", 0.15) : { opacity: 0 }), position: "relative" }}>
          <div
            style={{
              position: "relative",
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: "0 24px 64px rgba(30,42,56,.18)",
            }}
          >
            <img
              src="https://dentalclinicinwhitefield.com/wp-content/uploads/2025/04/Cosmetic-Dentistry-5.png"
              alt="Shanti Dental Clinic"
              style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(30,42,56,.3) 0%, transparent 55%)",
              }}
            />
          </div>

          {/* Floating badge — bottom left */}
          <div
            style={{
              position: "absolute",
              bottom: -18,
              left: -22,
              background: C.white,
              borderRadius: 18,
              padding: "16px 22px",
              boxShadow: "0 12px 40px rgba(30,42,56,.14)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              animation: "floatY 3.5s ease-in-out infinite",
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                background: C.redBg,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Smile size={22} color={C.red} />
            </div>
            <div>
              <div style={{ fontSize: ".78rem", color: C.lightGray, marginBottom: 2 }}>Happy Patients</div>
              <div
                style={{ fontSize: "1.35rem", fontWeight: 800, color: C.navyLight, fontFamily: F.playfair }}
              >
                10,000+
              </div>
            </div>
          </div>

          {/* Floating badge — top right */}
          <div
            style={{
              position: "absolute",
              top: 24,
              right: -20,
              background: C.navyLight,
              borderRadius: 16,
              padding: "14px 20px",
              boxShadow: "0 10px 32px rgba(30,42,56,.25)",
              textAlign: "center",
              animation: "floatY2 4s ease-in-out 1s infinite",
            }}
          >
            <div
              style={{ fontSize: "1.5rem", fontWeight: 800, fontFamily: F.playfair, color: C.red }}
            >
              98%
            </div>
            <div style={{ fontSize: ".78rem", color: C.lightGray, marginTop: 2 }}>Success Rate</div>
          </div>
        </div>
      </main>

      {/* ── Stats Bar ── */}
      <div
        style={{
          background: C.bg,
          padding: "0 48px 48px",
          ...(visible ? anim("fadeUp", 0.4, 0.6) : { opacity: 0 }),
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 20,
          }}
        >
          {heroStats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: "36px 40px",
                textAlign: "center",
                borderRadius: 20,
                background: s.accent ? C.red : C.navyLight,
                boxShadow: s.accent
                  ? "0 8px 32px rgba(231,76,60,.35)"
                  : "0 8px 32px rgba(30,42,56,.22)",
              }}
            >
              <div
                style={{
                  fontFamily: F.playfair,
                  fontSize: "2.4rem",
                  fontWeight: 800,
                  color: C.white,
                  lineHeight: 1,
                  marginBottom: 8,
                }}
              >
                {visible ? <CountUp target={s.value} /> : s.value}
              </div>
              <div
                style={{
                  fontSize: ".9rem",
                  fontWeight: 500,
                  color: "rgba(255,255,255,.75)",
                  letterSpacing: ".3px",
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