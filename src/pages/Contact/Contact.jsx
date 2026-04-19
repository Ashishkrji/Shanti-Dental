import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  ArrowUpRight,
  Navigation,
  ChevronDown,
  Star,
  Sparkles,
  Shield,
  Award,
  Users,
  Zap,
} from "lucide-react";

// ─── Constants ────────────────────────────────────────────────
const PHONE = "9555140253";
const EMAIL = "drpranaykumar2015@gmail.com";
const ADDRESS1 = "Danapur Khagaul Road, Vijay Singh Yadav Path";
const ADDRESS2 = "Opposite Radiant School, Patna – 801105";
const GBP_LINK = "https://share.google/IMeCzWFDbh4DejrVt";
const CLINIC = "Shanti Dental Multispeciality Centre";

const SERVICES = [
  "Orthodontic Treatment",
  "Cosmetic Dentistry",
  "Root Canal Treatment",
  "Wisdom Tooth Extraction",
  "Dental Implants",
  "Cleft Lip & Palate",
  "Jaw Fracture Treatment",
  "Laser Dentistry",
  "Prosthetic Dentistry",
  "Teeth Whitening",
  "Child Dental Care",
  "Full Mouth Reconstruction",
];

// ─── Design Tokens ────────────────────────────────────────────
const C = {
  bg: "#FAFAF7",
  ink: "#0D0D0D",
  inkMid: "#3A3A3A",
  muted: "#8C8C8C",
  accent: "#C0392B",
  accentL: "#F9EEEC",
  line: "#E2E0D8",
  card: "#F3F2ED",
  white: "#FFFFFF",
};
const F = {
  serif: "'Cormorant Garamond', Georgia, serif",
  sans: "'DM Sans', sans-serif",
};

// ─── JSON-LD Schema ───────────────────────────────────────────
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Dentist", "LocalBusiness"],
      "@id": "https://shantidental.in/#business",
      name: `${CLINIC} – Best Dental Clinic in Patna`,
      url: "https://shantidental.in",
      telephone: `+91${PHONE}`,
      email: EMAIL,
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Card",
      description:
        "Shanti Dental Multispeciality Centre (SMDC) is the best dental clinic in Patna, Bihar — offering orthodontics, Invisalign, dental implants, root canal, laser dentistry, cosmetic dentistry, paediatric care and more. Led by Dr. Pranay Kumar (BDS, MDS Orthodontics) — the best dental doctor in Patna.",
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS1,
        addressLocality: "Patna",
        addressRegion: "Bihar",
        postalCode: "801105",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 25.5956, longitude: 85.0331 },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "13:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "17:00",
          closes: "20:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
      },
      medicalSpecialty: [
        "Dentistry",
        "Orthodontics",
        "Oral Surgery",
        "Maxillofacial Surgery",
      ],
      sameAs: [GBP_LINK],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What makes SMDC the best dental clinic in Patna?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SMDC is led by Dr. Pranay Kumar (BDS, MDS Orthodontics) — the best dental doctor in Patna with 15+ years of experience, AIIMS-trained specialists, advanced digital imaging, laser dentistry and ISO-certified sterilisation.",
          },
        },
        {
          "@type": "Question",
          name: "Where is the best dental clinic in Patna?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `${ADDRESS1}, ${ADDRESS2}.`,
          },
        },
        {
          "@type": "Question",
          name: "What are the clinic timings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mon–Sat: 10:00 AM–1:00 PM and 5:00 PM–8:00 PM. Sunday by appointment.",
          },
        },
        {
          "@type": "Question",
          name: "How to book at the best dental clinic in Patna?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Call +91 ${PHONE}, WhatsApp, or fill the contact form. Instant WhatsApp confirmation.`,
          },
        },
        {
          "@type": "Question",
          name: "Does Shanti Dental offer dental implants in Patna?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — permanent titanium implants by Dr. Praveen Kumar (BDS, MDS) at affordable prices.",
          },
        },
        {
          "@type": "Question",
          name: "Is root canal treatment painful at Shanti Dental?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No — virtually painless using modern anaesthesia and advanced rotary endodontic equipment.",
          },
        },
      ],
    },
  ],
};

// ─── Hooks ────────────────────────────────────────────────────
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

// ─── Style + Schema ───────────────────────────────────────────
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
@keyframes fadeUp   {from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes fadeLeft {from{opacity:0;transform:translateX(-32px)}to{opacity:1;transform:none}}
@keyframes fadeRight{from{opacity:0;transform:translateX(32px)}to{opacity:1;transform:none}}
@keyframes scaleIn  {from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
.cp{font-family:'DM Sans',sans-serif;background:#FAFAF7;color:#0D0D0D;overflow-x:hidden;}
.cp a{text-decoration:none;}
.rv-up{opacity:0;}.rv-up.v{animation:fadeUp .65s cubic-bezier(.22,1,.36,1) forwards;}
.rv-l {opacity:0;}.rv-l.v {animation:fadeLeft .65s cubic-bezier(.22,1,.36,1) forwards;}
.rv-r {opacity:0;}.rv-r.v {animation:fadeRight .65s cubic-bezier(.22,1,.36,1) forwards;}
.rv-sc{opacity:0;}.rv-sc.v{animation:scaleIn .55s cubic-bezier(.22,1,.36,1) forwards;}
.ci{width:100%;padding:13px 16px;border:1.5px solid #E2E0D8;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:.9rem;color:#0D0D0D;background:#fff;outline:none;transition:border-color .2s,box-shadow .2s;}
.ci:focus{border-color:#C0392B;box-shadow:0 0 0 3px rgba(192,57,43,.1);}
.ci::placeholder{color:#8C8C8C;}
.fl{font-size:.75rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:#3A3A3A;display:block;margin-bottom:7px;}
.faq-item{border-bottom:1px solid #E2E0D8;}
.faq-q{width:100%;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:22px 0;font-family:'DM Sans',sans-serif;font-size:.95rem;font-weight:600;color:#0D0D0D;text-align:left;gap:16px;}
.faq-a{overflow:hidden;transition:max-height .38s cubic-bezier(.22,1,.36,1),opacity .3s ease;}
.ic-hover{transition:transform .2s,box-shadow .2s;}
.section-num{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;color:rgba(13,13,13,.04);position:absolute;line-height:1;pointer-events:none;user-select:none;}
`;

function StyleTag() {
  useEffect(() => {
    if (document.getElementById("cp-css")) return;
    const t = document.createElement("style");
    t.id = "cp-css";
    t.textContent = STYLES;
    document.head.appendChild(t);
  }, []);
  return null;
}
function SchemaTag() {
  useEffect(() => {
    if (document.getElementById("cp-schema")) return;
    const t = document.createElement("script");
    t.id = "cp-schema";
    t.type = "application/ld+json";
    t.textContent = JSON.stringify(SCHEMA);
    document.head.appendChild(t);
  }, []);
  return null;
}

// ─── Shared sub-components ────────────────────────────────────
const WaIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const GoogleG = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

function Pill({ children, light }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: ".7rem",
        fontWeight: 700,
        letterSpacing: ".1em",
        textTransform: "uppercase",
        color: light ? "rgba(255,255,255,.6)" : C.accent,
        background: light ? "rgba(255,255,255,.08)" : C.accentL,
        padding: "5px 14px",
        borderRadius: 50,
      }}
    >
      {children}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════════════════════
function Hero() {
  return (
    <section
      aria-label={`Contact ${CLINIC} – Best Dental Clinic in Patna`}
      style={{
        position: "relative",
        minHeight: "96vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        overflow: "hidden",
      }}
    >
      {/* Left dark panel */}
      <div
        style={{
          background: `linear-gradient(160deg,${C.ink} 0%,#1a1a1a 100%)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          position: "relative",
          zIndex: 1,
          overflow: "hidden",
        }}
      >
        <span
          className="section-num"
          style={{
            fontSize: "clamp(100px,16vw,200px)",
            bottom: "-.1em",
            left: "-.05em",
          }}
        >
          01
        </span>

        <div
          style={{
            width: 44,
            height: 3,
            background: C.accent,
            borderRadius: 2,
            marginBottom: 28,
            animation: "scaleIn .5s ease both",
          }}
        />

        <div style={{ animation: "fadeUp .7s ease both" }}>
          <Pill light>
            <Sparkles size={11} /> Best Dental Clinic in Patna · SMDC
          </Pill>
        </div>

        <h1
          style={{
            fontFamily: F.serif,
            fontSize: "clamp(2.8rem,5.5vw,5rem)",
            fontWeight: 600,
            lineHeight: 0.98,
            color: C.white,
            margin: "24px 0 22px",
            animation: "fadeUp .7s .1s ease both",
          }}
        >
          Your Smile
          <br />
          <em style={{ color: C.accent, fontStyle: "italic" }}>Starts Here</em>
        </h1>

        <p
          style={{
            fontSize: ".97rem",
            lineHeight: 1.85,
            color: "rgba(255,255,255,.48)",
            maxWidth: 370,
            marginBottom: 10,
            animation: "fadeUp .7s .18s ease both",
          }}
        >
          Book at the{" "}
          <span style={{ color: "rgba(255,255,255,.82)", fontWeight: 600 }}>
            best dental clinic in Patna
          </span>{" "}
          — call, WhatsApp, or drop in. Dr. Pranay Kumar & our specialist team
          are here for your complete dental health.
        </p>
        <p
          style={{
            fontSize: ".84rem",
            color: "rgba(255,255,255,.28)",
            marginBottom: 40,
            animation: "fadeUp .7s .22s ease both",
          }}
        >
          Serving Danapur · Khagaul · Bailey Road · Boring Road · Patna City
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            animation: "fadeUp .7s .3s ease both",
          }}
        >
          <a
            href={`https://wa.me/91${PHONE}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              background: "#25D366",
              color: C.white,
              padding: "14px 28px",
              borderRadius: 50,
              fontSize: ".88rem",
              fontWeight: 700,
              boxShadow: "0 4px 20px rgba(37,211,102,.35)",
              transition: "transform .2s,box-shadow .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 8px 28px rgba(37,211,102,.45);";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(37,211,102,.35)";
            }}
          >
            <WaIcon size={17} /> WhatsApp Us
          </a>
          <a
            href={`tel:${PHONE}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1.5px solid rgba(255,255,255,.18)",
              color: C.white,
              padding: "13px 26px",
              borderRadius: 50,
              fontSize: ".88rem",
              fontWeight: 600,
              transition: "background .2s,border-color .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,.08)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,.38)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,.18)";
            }}
          >
            <Phone size={14} /> +91 {PHONE}
          </a>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            marginTop: 52,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,.08)",
            animation: "fadeUp .7s .4s ease both",
          }}
        >
          {[
            ["15+", "Years of Care"],
            ["10K+", "Happy Patients"],
            ["4.9★", "Google Rating"],
          ].map(([n, l]) => (
            <div key={l}>
              <div
                style={{
                  fontFamily: F.serif,
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: C.white,
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: ".7rem",
                  color: "rgba(255,255,255,.3)",
                  marginTop: 4,
                  letterSpacing: ".05em",
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginTop: 24,
            animation: "fadeUp .7s .48s ease both",
          }}
        >
          {[
            "Best Dental Doctor Patna",
            "Orthodontist Patna",
            "Dental Implants Patna",
          ].map((kw) => (
            <span
              key={kw}
              style={{
                fontSize: ".67rem",
                fontWeight: 600,
                letterSpacing: ".05em",
                color: "rgba(255,255,255,.2)",
                border: "1px solid rgba(255,255,255,.1)",
                padding: "4px 10px",
                borderRadius: 50,
              }}
            >
              {kw}
            </span>
          ))}
        </div>
      </div>

      {/* Right image panel */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?q=80&w=1600"
          alt={`${CLINIC} – Best Dental Clinic in Patna Bihar`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            display: "block",
            transform: "scale(1.04)",
            transition: "transform 9s ease",
          }}
          onLoad={(e) => (e.target.style.transform = "scale(1)")}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right,rgba(13,13,13,.28) 0%,transparent 45%)",
          }}
        />

        {/* Top-right trust card */}
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 28,
            background: "rgba(255,255,255,.93)",
            backdropFilter: "blur(20px)",
            borderRadius: 18,
            padding: "15px 18px",
            boxShadow: "0 16px 48px rgba(0,0,0,.16)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            animation: "fadeLeft .7s .3s ease both",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: C.accentL,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Award size={17} color={C.accent} />
          </div>
          <div>
            <div style={{ fontSize: ".78rem", fontWeight: 700, color: C.ink }}>
              #1 Dental Clinic Patna
            </div>
            <div style={{ fontSize: ".7rem", color: C.muted, marginTop: 1 }}>
              Trusted · Est. 2010 · Bihar
            </div>
          </div>
        </div>

        {/* Rating card */}
        <div
          style={{
            position: "absolute",
            bottom: 120,
            right: 28,
            background: "rgba(255,255,255,.93)",
            backdropFilter: "blur(20px)",
            borderRadius: 18,
            padding: "16px 20px",
            boxShadow: "0 16px 48px rgba(0,0,0,.15)",
            animation: "fadeLeft .7s .45s ease both",
          }}
        >
          <div style={{ display: "flex", gap: 3, marginBottom: 6 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={13} color="#facc15" fill="#facc15" />
            ))}
          </div>
          <div
            style={{
              fontFamily: F.serif,
              fontSize: "1.5rem",
              fontWeight: 700,
              color: C.ink,
              lineHeight: 1,
            }}
          >
            4.9 / 5
          </div>
          <div style={{ fontSize: ".7rem", color: C.muted, marginTop: 3 }}>
            500+ Google Reviews
          </div>
        </div>

        {/* Address overlay */}
        <address
          style={{
            position: "absolute",
            bottom: 28,
            left: 28,
            right: 28,
            background: "rgba(255,255,255,.92)",
            backdropFilter: "blur(16px)",
            borderRadius: 18,
            padding: "20px 24px",
            display: "flex",
            gap: 14,
            alignItems: "flex-start",
            boxShadow: "0 20px 50px rgba(0,0,0,.17)",
            fontStyle: "normal",
            animation: "fadeUp .7s .5s ease both",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: C.accentL,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <MapPin size={16} color={C.accent} />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: ".68rem",
                fontWeight: 700,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: C.muted,
                marginBottom: 3,
              }}
            >
              Best Dental Clinic in Patna – Location
            </div>
            <div
              style={{
                fontSize: ".86rem",
                fontWeight: 600,
                color: C.ink,
                lineHeight: 1.45,
              }}
            >
              {ADDRESS1}
            </div>
            <div style={{ fontSize: ".79rem", color: C.muted }}>{ADDRESS2}</div>
          </div>
          <a
            href="https://maps.google.com/?q=Shanti+Multispeciality+Dental+Centre+Patna"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: ".74rem",
              fontWeight: 700,
              color: C.accent,
              flexShrink: 0,
              marginTop: 2,
            }}
          >
            Directions <ArrowUpRight size={12} />
          </a>
        </address>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// INFO STRIP
// ═══════════════════════════════════════════════════════════════
function InfoStrip() {
  const [ref, vis] = useReveal();
  const items = [
    {
      icon: <Phone size={21} color={C.accent} />,
      tag: "Primary Contact",
      label: "Call & Book Appointment",
      value: `+91 ${PHONE}`,
      sub: "Available during clinic hours",
      href: `tel:${PHONE}`,
    },
    {
      icon: <Mail size={21} color={C.accent} />,
      tag: "Email Us",
      label: "Digital Contact",
      value: EMAIL,
      sub: "We respond within 24 hours",
      href: `mailto:${EMAIL}`,
    },
    {
      icon: <Clock size={21} color={C.accent} />,
      tag: "Sunday: By Appointment",
      label: "Clinic Timings",
      value: "Mon – Sat",
      sub: "10:00 AM – 1:00 PM  ·  5:00 PM – 8:00 PM",
      href: null,
    },
    {
      icon: <MapPin size={21} color={C.accent} />,
      tag: "Get Directions →",
      label: "Visit Us – Best Dental Clinic Patna",
      value: "Danapur, Patna – 801105",
      sub: "Opp. Radiant School, Khagaul Road",
      href: "https://maps.google.com/?q=Shanti+Multispeciality+Dental+Centre+Patna",
    },
  ];
  return (
    <section
      aria-label="Contact Info"
      style={{
        background: C.white,
        borderTop: `4px solid ${C.accent}`,
        borderBottom: `1px solid ${C.line}`,
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
        }}
      >
        {items.map((item, i) => {
          const inner = (
            <div
              style={{
                padding: "36px 30px",
                display: "flex",
                flexDirection: "column",
                borderRight: i < 3 ? `1px solid ${C.line}` : "none",
                height: "100%",
                transition: "background .2s",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: ".65rem",
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: C.accent,
                  background: C.accentL,
                  padding: "3px 10px",
                  borderRadius: 50,
                  marginBottom: 18,
                  width: "fit-content",
                }}
              >
                {item.tag}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 13,
                    background: C.accentL,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <span
                  style={{
                    fontSize: ".69rem",
                    fontWeight: 700,
                    letterSpacing: ".07em",
                    textTransform: "uppercase",
                    color: C.muted,
                  }}
                >
                  {item.label}
                </span>
              </div>
              <div
                style={{
                  fontFamily: F.serif,
                  fontSize: "1.12rem",
                  fontWeight: 700,
                  color: C.ink,
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}
              >
                {item.value}
              </div>
              <div
                style={{ fontSize: ".79rem", color: C.muted, lineHeight: 1.65 }}
              >
                {item.sub}
              </div>
            </div>
          );
          return item.href ? (
            <a
              key={i}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`rv-up ${vis ? "v" : ""}`}
              style={{
                animationDelay: `${i * 0.09}s`,
                display: "block",
                textDecoration: "none",
                color: "inherit",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.firstChild.style.background = C.bg)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.firstChild.style.background = "transparent")
              }
            >
              {inner}
            </a>
          ) : (
            <div
              key={i}
              className={`rv-up ${vis ? "v" : ""}`}
              style={{ animationDelay: `${i * 0.09}s` }}
            >
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// SEO ABOUT SECTION
// ═══════════════════════════════════════════════════════════════
function AboutClinic() {
  const [ref, vis] = useReveal(0.08);
  const features = [
    { icon: Award, text: "15+ Years – Best Dental Clinic in Patna" },
    { icon: Shield, text: "ISO-Certified Sterilisation Protocols" },
    { icon: Zap, text: "Digital X-Ray, 3D Imaging & Laser Dentistry" },
    { icon: Users, text: "AIIMS-Trained Best Dental Doctors Bihar" },
  ];
  return (
    <section
      aria-label="About SMDC – Best Dental Clinic Patna"
      style={{ background: C.bg, padding: "96px 48px" }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 72,
          alignItems: "center",
        }}
      >
        <div className={`rv-l ${vis ? "v" : ""}`}>
          <span
            style={{
              fontSize: ".7rem",
              fontWeight: 700,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: C.accent,
            }}
          >
            — Why Choose SMDC
          </span>
          <h2
            style={{
              fontFamily: F.serif,
              fontSize: "clamp(2rem,3.5vw,3rem)",
              fontWeight: 700,
              lineHeight: 1.12,
              margin: "14px 0 20px",
            }}
          >
            The Best Dental Clinic
            <br />
            <em style={{ fontStyle: "italic", color: C.muted }}>
              in Patna, Bihar
            </em>
          </h2>
          <p
            style={{
              fontSize: ".95rem",
              lineHeight: 1.9,
              color: C.inkMid,
              marginBottom: 16,
            }}
          >
            <strong>Shanti Dental Multispeciality Centre (SMDC)</strong> is
            Patna's most trusted dental destination since 2010, led by{" "}
            <strong>Dr. Pranay Kumar</strong> — distinguished orthodontist,
            director of SMDC and the{" "}
            <strong>best dental doctor in Patna</strong> with 15+ years of
            clinical experience. Our AIIMS-trained team covers every dental need
            under one roof.
          </p>
          <p
            style={{
              fontSize: ".95rem",
              lineHeight: 1.9,
              color: C.inkMid,
              marginBottom: 28,
            }}
          >
            Whether you need{" "}
            <strong>braces, Invisalign, dental implants</strong>, painless{" "}
            <strong>root canal treatment</strong>, or a{" "}
            <strong>smile makeover in Patna</strong> — our specialist dental
            doctors are here for every smile across Bihar.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 28,
            }}
          >
            {[
              "15+ Years in Patna",
              "10,000+ Patients Treated",
              "ISO-Certified Safety",
              "Painless Treatments",
              "Digital X-Ray & 3D Imaging",
              "Same-Day Appointments",
            ].map((f, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <CheckCircle2
                  size={14}
                  color={C.accent}
                  style={{ flexShrink: 0 }}
                />
                <span style={{ fontSize: ".84rem", color: C.inkMid }}>{f}</span>
              </div>
            ))}
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
          >
            {features.map(({ icon: Icon, text }, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: C.white,
                  border: `1px solid ${C.line}`,
                  borderRadius: 12,
                  padding: "11px 14px",
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: C.accentL,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={13} color={C.accent} />
                </div>
                <span
                  style={{
                    fontSize: ".77rem",
                    fontWeight: 600,
                    color: C.inkMid,
                    lineHeight: 1.4,
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`rv-r ${vis ? "v" : ""}`}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div
            style={{
              background: C.white,
              borderRadius: 22,
              border: `1px solid ${C.line}`,
              padding: "26px",
              boxShadow: "0 4px 24px rgba(0,0,0,.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginBottom: 16,
              }}
            >
              <GoogleG />
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: ".9rem", color: C.ink }}
                >
                  Google Rating · Best Dental Clinic Patna
                </div>
                <div style={{ fontSize: ".74rem", color: C.muted }}>
                  500+ verified reviews on Google Business
                </div>
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  fontFamily: F.serif,
                  fontSize: "2.1rem",
                  fontWeight: 700,
                  color: C.ink,
                  lineHeight: 1,
                }}
              >
                4.9
              </div>
            </div>
            <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} color="#facc15" fill="#facc15" />
              ))}
            </div>
            <a
              href={GBP_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: ".82rem",
                fontWeight: 700,
                color: C.accent,
              }}
            >
              Read all reviews on Google <ArrowUpRight size={13} />
            </a>
          </div>
          <div
            style={{
              background: C.white,
              borderRadius: 22,
              border: `1px solid ${C.line}`,
              padding: "26px",
              boxShadow: "0 4px 24px rgba(0,0,0,.05)",
            }}
          >
            <div
              style={{
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: C.muted,
                marginBottom: 16,
              }}
            >
              Dental Services Available in Patna
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SERVICES.map((s) => (
                <span
                  key={s}
                  style={{
                    background: C.accentL,
                    color: C.accent,
                    fontSize: ".73rem",
                    fontWeight: 600,
                    padding: "5px 12px",
                    borderRadius: 50,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// CONTACT FORM + SIDEBAR
// ═══════════════════════════════════════════════════════════════
function ContactSection() {
  const [formRef, formVis] = useReveal();
  const [sideRef, sideVis] = useReveal();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
    address: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello! I'd like to book at ${CLINIC} – Best Dental Clinic in Patna.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service || "Not specified"}\n*Address:* ${form.address || "—"}\n*Message:* ${form.message || "—"}`,
    );
    window.open(`https://wa.me/91${PHONE}?text=${text}`, "_blank");
    setForm({ name: "", phone: "", service: "", message: "", address: "" });
  };

  return (
    <section
      aria-label="Book Appointment – Best Dental Clinic Patna"
      style={{ padding: "96px 48px", background: C.white }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            marginBottom: 60,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <span
              style={{
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: C.accent,
              }}
            >
              — 02 / Book Appointment
            </span>
            <h2
              style={{
                fontFamily: F.serif,
                fontSize: "clamp(2.2rem,4vw,3.4rem)",
                fontWeight: 700,
                lineHeight: 1.1,
                marginTop: 12,
              }}
            >
              Book at the Best
              <br />
              <em style={{ fontStyle: "italic", color: C.muted }}>
                Dental Clinic in Patna
              </em>
            </h2>
          </div>
          <p
            style={{
              fontSize: ".9rem",
              lineHeight: 1.8,
              color: C.muted,
              maxWidth: 340,
            }}
          >
            Fill the form and we'll confirm your slot on WhatsApp within
            minutes. Serving patients from Danapur, Khagaul, Patna City and
            across Bihar.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 48,
            alignItems: "start",
          }}
        >
          {/* Form */}
          <div
            ref={formRef}
            className={`rv-l ${formVis ? "v" : ""}`}
            style={{
              background: C.bg,
              borderRadius: 28,
              border: `1px solid ${C.line}`,
              padding: "52px 48px",
              boxShadow: "0 4px 32px rgba(0,0,0,.04)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(37,211,102,.1)",
                color: "#1a7a46",
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".06em",
                textTransform: "uppercase",
                padding: "6px 14px",
                borderRadius: 50,
                marginBottom: 28,
              }}
            >
              <WaIcon size={12} color="#1a7a46" /> Sends via WhatsApp · Instant
              Confirmation
            </div>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 20 }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                }}
              >
                {[
                  {
                    label: "Full Name",
                    key: "name",
                    type: "text",
                    ph: "Your full name",
                  },
                  {
                    label: "Phone Number",
                    key: "phone",
                    type: "tel",
                    ph: "+91 XXXXX XXXXX",
                  },
                ].map(({ label, key, type, ph }) => (
                  <div key={key}>
                    <label className="fl" htmlFor={`f-${key}`}>
                      {label} <span style={{ color: C.accent }}>*</span>
                    </label>
                    <input
                      id={`f-${key}`}
                      type={type}
                      placeholder={ph}
                      value={form[key]}
                      required
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="ci"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="fl" htmlFor="f-service">
                  Select Dental Service
                </label>
                <select
                  id="f-service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="ci"
                  style={{ cursor: "pointer" }}
                >
                  <option value="">
                    Choose a dental service at SMDC Patna
                  </option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="fl" htmlFor="f-address">
                  Your Area / Locality in Patna
                </label>
                <textarea
                  id="f-address"
                  placeholder="e.g. Danapur, Khagaul, Bailey Road, Boring Road…"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  rows={2}
                  className="ci"
                  style={{ resize: "vertical" }}
                />
              </div>
              <div>
                <label className="fl" htmlFor="f-message">
                  Message / Preferred Date & Time
                </label>
                <textarea
                  id="f-message"
                  placeholder="Any symptoms, concern, or preferred appointment slot…"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={4}
                  className="ci"
                  style={{ resize: "vertical", minHeight: 110 }}
                />
              </div>
              <button
                type="submit"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  width: "100%",
                  background: "#25D366",
                  color: C.white,
                  border: "none",
                  padding: "15px 0",
                  borderRadius: 14,
                  fontFamily: F.sans,
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 18px rgba(37,211,102,.3)",
                  transition: "transform .2s,box-shadow .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 28px rgba(37,211,102,.45);";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow =
                    "0 4px 18px rgba(37,211,102,.3)";
                }}
              >
                <WaIcon size={19} /> Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div
            ref={sideRef}
            className={`rv-r ${sideVis ? "v" : ""}`}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <div
              style={{
                background: C.bg,
                borderRadius: 20,
                border: `1px solid ${C.line}`,
                padding: "30px 26px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 22,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: C.accentL,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Clock size={18} color={C.accent} />
                </div>
                <div
                  style={{
                    fontFamily: F.serif,
                    fontSize: "1.2rem",
                    fontWeight: 700,
                  }}
                >
                  Clinic Timings
                </div>
              </div>
              {[
                {
                  day: "Monday – Saturday",
                  slots: ["10:00 AM – 1:00 PM", "5:00 PM – 8:00 PM"],
                },
                { day: "Sunday", slots: ["By Appointment Only"] },
              ].map((t, i, arr) => (
                <div
                  key={i}
                  style={{
                    paddingBottom: i < arr.length - 1 ? 18 : 0,
                    marginBottom: i < arr.length - 1 ? 18 : 0,
                    borderBottom:
                      i < arr.length - 1 ? `1px solid ${C.line}` : "none",
                  }}
                >
                  <div
                    style={{
                      fontSize: ".7rem",
                      fontWeight: 700,
                      letterSpacing: ".07em",
                      textTransform: "uppercase",
                      color: C.muted,
                      marginBottom: 10,
                    }}
                  >
                    {t.day}
                  </div>
                  {t.slots.map((s) => (
                    <div
                      key={s}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: C.accent,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: ".87rem",
                          fontWeight: 600,
                          color: C.ink,
                        }}
                      >
                        {s}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {[
              {
                href: `https://wa.me/91${PHONE}`,
                bg: "#25D366",
                sh: "rgba(37,211,102,.3)",
                icon: <WaIcon size={17} />,
                label: "Chat on WhatsApp",
              },
              {
                href: `tel:${PHONE}`,
                bg: C.accent,
                sh: "rgba(192,57,43,.25)",
                icon: <Phone size={16} color="white" />,
                label: `Call: +91 ${PHONE}`,
              },
            ].map((btn, i) => (
              <a
                key={i}
                href={btn.href}
                target={btn.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  background: btn.bg,
                  color: C.white,
                  padding: "15px 0",
                  borderRadius: 14,
                  fontSize: ".9rem",
                  fontWeight: 700,
                  boxShadow: `0 4px 16px ${btn.sh}`,
                  transition: "transform .2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
              >
                {btn.icon} {btn.label}
              </a>
            ))}

            <a
              href={GBP_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                background: C.white,
                border: `1px solid ${C.line}`,
                borderRadius: 18,
                padding: "18px 20px",
                transition: "border-color .2s,transform .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = C.accent;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = C.line;
                e.currentTarget.style.transform = "";
              }}
            >
              <GoogleG />
              <div>
                <div
                  style={{ fontSize: ".85rem", fontWeight: 700, color: C.ink }}
                >
                  Happy with our service?
                </div>
                <div style={{ fontSize: ".74rem", color: C.muted }}>
                  Leave us a Google Review ⭐
                </div>
              </div>
              <ArrowRight
                size={15}
                color={C.muted}
                style={{ marginLeft: "auto" }}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAP
// ═══════════════════════════════════════════════════════════════
function MapSection() {
  const [ref, vis] = useReveal(0.05);
  return (
    <section
      aria-label="Best Dental Clinic Location in Patna"
      style={{ padding: "0 48px 96px", background: C.bg }}
    >
      <div
        ref={ref}
        className={`rv-up ${vis ? "v" : ""}`}
        style={{ maxWidth: 1280, margin: "0 auto" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              style={{
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: C.accent,
              }}
            >
              — 03 / Find Us
            </span>
            <h2
              style={{
                fontFamily: F.serif,
                fontSize: "clamp(2rem,3.5vw,2.8rem)",
                fontWeight: 700,
                lineHeight: 1.18,
                marginTop: 10,
              }}
            >
              Best Dental Clinic in Danapur, Patna
            </h2>
            <p style={{ fontSize: ".87rem", color: C.muted, marginTop: 6 }}>
              {ADDRESS1}, {ADDRESS2} · Accessible from Khagaul · Bailey Road ·
              Boring Road
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Shanti+Multispeciality+Dental+Centre+Patna"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: C.ink,
              color: C.white,
              padding: "12px 24px",
              borderRadius: 50,
              fontSize: ".82rem",
              fontWeight: 700,
              boxShadow: "0 4px 16px rgba(13,13,13,.18)",
              transition: "background .2s,transform .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = C.accent;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = C.ink;
              e.currentTarget.style.transform = "";
            }}
          >
            <Navigation size={14} /> Get Directions
          </a>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          {[
            "Danapur",
            "Khagaul",
            "Bailey Road",
            "Boring Road",
            "Patna City",
            "Bankipur",
            "Rajendra Nagar",
          ].map((area) => (
            <span
              key={area}
              style={{
                background: C.white,
                border: `1px solid ${C.line}`,
                color: C.inkMid,
                fontSize: ".74rem",
                fontWeight: 600,
                padding: "5px 13px",
                borderRadius: 50,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <MapPin size={10} color={C.accent} /> {area}
            </span>
          ))}
        </div>
        <div
          style={{
            borderRadius: 24,
            overflow: "hidden",
            border: `1px solid ${C.line}`,
            boxShadow: "0 12px 40px rgba(0,0,0,.07)",
            height: 440,
          }}
        >
          <iframe
            title={`${CLINIC} – Best Dental Clinic in Patna Location`}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.3!2d85.0331!3d25.5956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58dce8f6a3e5%3A0x9a99e50d85b22d5e!2sDanapur%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// FAQ
// ═══════════════════════════════════════════════════════════════
function FaqSection() {
  const [ref, vis] = useReveal(0.08);
  const [open, setOpen] = useState(null);
  const faqs = [
    {
      q: "What makes SMDC the best dental clinic in Patna?",
      a: `SMDC is led by Dr. Pranay Kumar (BDS, MDS Orthodontics) — the best dental doctor in Patna with 15+ years of experience. Our AIIMS-trained team, advanced digital imaging, laser dentistry and ISO-certified protocols make us the best dental clinic in Patna for all age groups.`,
    },
    {
      q: "Who is the best dental doctor in Patna for braces & Invisalign?",
      a: "Dr. Pranay Kumar specialises in child & adult orthodontics, metal braces, invisible lingual braces, Invisalign, and dentofacial orthopedics — treating children from age 7 onwards. He is widely regarded as the best dental doctor in Patna for orthodontic treatment.",
    },
    {
      q: "Where is the best dental clinic in Patna located?",
      a: `${ADDRESS1}, ${ADDRESS2}. Easily accessible from Danapur, Khagaul, Bailey Road, Boring Road and Patna City.`,
    },
    {
      q: "What are the clinic timings at Shanti Dental?",
      a: "Mon–Sat: Morning 10:00 AM–1:00 PM · Evening 5:00 PM–8:00 PM. Sunday appointments available on request.",
    },
    {
      q: "How do I book an appointment at the best dental clinic in Patna?",
      a: `Call +91 ${PHONE}, WhatsApp, or fill the contact form above. We confirm your slot instantly via WhatsApp — no waiting.`,
    },
    {
      q: "Does Shanti Dental offer dental implants in Patna?",
      a: "Yes — permanent titanium dental implants by specialist Oral Surgeon Dr. Praveen Kumar (BDS, MDS) at transparent, affordable prices.",
    },
    {
      q: "Is root canal treatment painful at Shanti Dental?",
      a: "Absolutely not. Root canals at SMDC are virtually painless using modern local anaesthesia and advanced rotary endodontic equipment. Most patients resume normal activities within 24 hours.",
    },
    {
      q: "Do you offer child dental care in Patna?",
      a: "Yes. Dr. Pranay Kumar treats children for jaw growth problems from age 7 onwards, and Dr. Surabhi Narayan handles full paediatric dental care — making SMDC the best dental clinic in Patna for kids too.",
    },
  ];
  return (
    <section
      aria-label="FAQs – Best Dental Clinic in Patna"
      style={{ padding: "0 48px 96px", background: C.bg }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          ref={ref}
          className={`rv-up ${vis ? "v" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: "0.85fr 1.15fr",
            gap: 72,
            alignItems: "start",
          }}
        >
          <div style={{ position: "sticky", top: 80 }}>
            <span
              style={{
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: C.accent,
              }}
            >
              — 04 / FAQs
            </span>
            <h2
              style={{
                fontFamily: F.serif,
                fontSize: "clamp(2rem,3.5vw,3rem)",
                fontWeight: 700,
                lineHeight: 1.12,
                margin: "14px 0 16px",
              }}
            >
              Questions About
              <br />
              <em style={{ fontStyle: "italic", color: C.muted }}>
                Our Dental Clinic
              </em>
            </h2>
            <p
              style={{
                fontSize: ".9rem",
                lineHeight: 1.8,
                color: C.muted,
                marginBottom: 28,
              }}
            >
              Common questions about the{" "}
              <strong style={{ color: C.inkMid }}>
                best dental clinic in Patna
              </strong>{" "}
              — timings, services, doctors, and booking.
            </p>
            <a
              href={`https://wa.me/91${PHONE}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.accent,
                color: C.white,
                padding: "12px 22px",
                borderRadius: 50,
                fontSize: ".85rem",
                fontWeight: 700,
                boxShadow: "0 4px 14px rgba(192,57,43,.3)",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              Ask on WhatsApp <ArrowRight size={14} />
            </a>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 22,
              }}
            >
              {[
                "Best Dental Clinic Patna",
                "Best Dental Doctor",
                "Dental Hospital Danapur",
                "Orthodontist Patna",
                "Root Canal Patna",
              ].map((kw) => (
                <span
                  key={kw}
                  style={{
                    background: C.accentL,
                    color: C.accent,
                    fontSize: ".68rem",
                    fontWeight: 700,
                    padding: "4px 11px",
                    borderRadius: 50,
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
          <div
            style={{
              background: C.white,
              borderRadius: 24,
              border: `1px solid ${C.line}`,
              padding: "8px 32px",
              boxShadow: "0 4px 24px rgba(0,0,0,.04)",
            }}
          >
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={17}
                    color={C.muted}
                    style={{
                      flexShrink: 0,
                      transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform .3s",
                    }}
                  />
                </button>
                <div
                  className="faq-a"
                  style={{
                    maxHeight: open === i ? 240 : 0,
                    opacity: open === i ? 1 : 0,
                  }}
                >
                  <p
                    style={{
                      fontSize: ".9rem",
                      lineHeight: 1.85,
                      color: C.inkMid,
                      paddingBottom: 20,
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// CTA BANNER
// ═══════════════════════════════════════════════════════════════
function CtaBanner() {
  const [ref, vis] = useReveal(0.1);
  return (
    <section
      aria-label="Book – Best Dental Clinic Patna"
      style={{ padding: "0 48px 80px", background: C.bg }}
    >
      <div
        ref={ref}
        className={`rv-up ${vis ? "v" : ""}`}
        style={{ maxWidth: 1280, margin: "0 auto" }}
      >
        <div
          style={{
            background: `linear-gradient(135deg,${C.ink} 0%,#1e1e1e 100%)`,
            borderRadius: 30,
            padding: "72px 80px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 32,
            flexWrap: "wrap",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -80,
              top: -80,
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: "rgba(192,57,43,.15)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "40%",
              bottom: -60,
              width: 240,
              height: 240,
              borderRadius: "50%",
              background: "rgba(255,255,255,.03)",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", maxWidth: 540 }}>
            <Pill light>
              <Sparkles size={11} /> Best Dental Clinic in Patna
            </Pill>
            <h2
              style={{
                fontFamily: F.serif,
                fontSize: "clamp(1.9rem,3.5vw,3rem)",
                fontWeight: 700,
                color: C.white,
                lineHeight: 1.12,
                margin: "20px 0 20px",
              }}
            >
              Ready for Your
              <br />
              <em style={{ fontStyle: "italic", color: C.accent }}>
                Perfect Smile?
              </em>
            </h2>
            {[
              "No waiting — instant WhatsApp confirmation",
              "Morning & evening slots, Mon–Sat",
              "AIIMS-trained best dental doctors Patna",
              "All dental specialities under one roof",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <CheckCircle2
                  size={13}
                  color={C.accent}
                  style={{ flexShrink: 0 }}
                />
                <span
                  style={{ fontSize: ".85rem", color: "rgba(255,255,255,.48)" }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              minWidth: 240,
              position: "relative",
            }}
          >
            <a
              href={`https://wa.me/91${PHONE}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                background: "#25D366",
                color: C.white,
                padding: "15px 32px",
                borderRadius: 50,
                fontSize: ".95rem",
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(37,211,102,.4)",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              <WaIcon size={17} /> WhatsApp Us
            </a>
            <a
              href={`tel:${PHONE}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                border: "1.5px solid rgba(255,255,255,.2)",
                color: C.white,
                padding: "14px 32px",
                borderRadius: 50,
                fontSize: ".9rem",
                fontWeight: 600,
                transition: "background .2s,border-color .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
              }}
            >
              <Phone size={15} /> Call Now
            </a>
            <div style={{ textAlign: "center", paddingTop: 6 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 2,
                  marginBottom: 4,
                }}
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={12} color="#facc15" fill="#facc15" />
                ))}
              </div>
              <span
                style={{ fontSize: ".7rem", color: "rgba(255,255,255,.28)" }}
              >
                4.9 · 500+ Google Reviews
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════
export default function Contact() {
  return (
    <>
      <StyleTag />
      <SchemaTag />
      <main className="cp" itemScope itemType="https://schema.org/Dentist">
        <meta
          itemProp="name"
          content={`${CLINIC} – Best Dental Clinic in Patna`}
        />
        <meta itemProp="telephone" content={`+91${PHONE}`} />
        <meta itemProp="email" content={EMAIL} />
        <Hero />
        <InfoStrip />
        <AboutClinic />
        <ContactSection />
        <MapSection />
        <FaqSection />
        <CtaBanner />
      </main>
    </>
  );
}
