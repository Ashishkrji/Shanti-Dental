import React, { useState, useEffect, useRef } from "react";
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Heart,
  Shield,
  Clock,
  Users,
  Star,
  Sparkles,
  Zap,
  MapPin,
  Phone,
  Quote,
  ChevronRight,
  Smile,
  Activity,
} from "lucide-react";

// ─── Design Tokens ────────────────────────────────────────────
const C = {
  red: "#E74C3C",
  redBg: "#fdecea",
  redDeep: "#c0392b",
  navy: "#1E2A38",
  navyMid: "#2d3f52",
  navyLight: "#3d5166",
  gray: "#6b7280",
  lightGray: "#9ca3af",
  bg: "#f5f6f8",
  white: "#ffffff",
  cardBg: "#f9fafb",
  cardBorder: "#f0f0f2",
  offWhite: "#fafbfc",
};
const F = {
  playfair: "'Playfair Display', serif",
  dm: "'DM Sans', sans-serif",
};

// ─── useInView Hook ───────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Data ─────────────────────────────────────────────────────
const whyUs = [
  {
    icon: Award,
    title: "15+ Years of Excellence",
    description:
      "Dr. Pranay Kumar founded Patna's most trusted dental clinic in 2010. Over 15 years of delivering world-class dental care to thousands of families across Bihar.",
  },
  {
    icon: Shield,
    title: "ISO-Certified Safety",
    description:
      "Fully accredited, licensed, and following international sterilisation protocols — your safety is our non-negotiable standard.",
  },
  {
    icon: Heart,
    title: "Patient-First Care",
    description:
      "Every treatment plan is personalised. From consultation to recovery, your comfort and health guide every decision we make.",
  },
  {
    icon: Zap,
    title: "Advanced Technology",
    description:
      "Digital X-rays, 3D imaging, laser dentistry, and Invisalign scanning — precision tools for painless, modern treatment.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Morning and evening slots available 6 days a week — designed to fit around your work, school, and family commitments.",
  },
  {
    icon: Users,
    title: "Multidisciplinary Team",
    description:
      "Orthodontists, oral surgeons, paediatric dentists, and general dentists — every dental need met under one roof in Patna.",
  },
];

const milestones = [
  {
    year: "2010",
    text: "Shanti Dental Multispeciality Centre founded by Dr. Pranay Kumar in Patna.",
  },
  {
    year: "2013",
    text: "Expanded with dedicated Oral Surgery and Orthodontics specialists.",
  },
  {
    year: "2017",
    text: "Introduced laser dentistry, digital 3D imaging, and Invisalign services.",
  },
  {
    year: "2021",
    text: "Celebrated 10,000+ happy patients — a milestone of trust in Bihar.",
  },
  {
    year: "2024",
    text: "Full clinic renovation with state-of-the-art equipment and 5 treatment bays.",
  },
];

const stats = [
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "10,000+", label: "Happy Patients", icon: Smile },
  { value: "25,000+", label: "Procedures Done", icon: Activity },
  { value: "98%", label: "Patient Satisfaction", icon: Star },
];

const services = [
  "Orthodontics & Braces",
  "Invisalign & Clear Aligners",
  "Dental Implants",
  "Oral & Maxillofacial Surgery",
  "Paediatric Dentistry",
  "Teeth Whitening & Veneers",
  "Root Canal Treatment",
  "Preventive Dental Care",
  "Wisdom Tooth Removal",
  "Smile Makeovers",
];

// ─── WhyCard ──────────────────────────────────────────────────
function WhyCard({ item, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...(visible
          ? {
              animation: `scaleIn 0.5s cubic-bezier(0.22,1,0.36,1) both`,
              animationDelay: `${index * 0.08}s`,
            }
          : { opacity: 0 }),
        background: hovered
          ? `linear-gradient(145deg, ${C.navy} 0%, ${C.navyMid} 100%)`
          : C.white,
        borderRadius: 24,
        padding: "36px 30px",
        border: `1.5px solid ${hovered ? "transparent" : C.cardBorder}`,
        boxShadow: hovered
          ? "0 24px 56px rgba(30,42,56,.28)"
          : "0 2px 16px rgba(30,42,56,.06)",
        transition: "all .35s cubic-bezier(0.22,1,0.36,1)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative corner accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: hovered ? "rgba(231,76,60,.12)" : "rgba(231,76,60,.05)",
          borderRadius: "0 24px 0 80px",
          transition: "background .35s",
        }}
      />

      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: 18,
          background: hovered ? "rgba(231,76,60,.2)" : C.redBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 22,
          transition: "background .3s",
        }}
      >
        <Icon size={26} color={C.red} />
      </div>
      <h3
        style={{
          fontFamily: F.playfair,
          fontSize: "1.1rem",
          fontWeight: 700,
          color: hovered ? C.white : C.navy,
          marginBottom: 12,
          transition: "color .3s",
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          color: hovered ? "rgba(255,255,255,.7)" : C.gray,
          fontSize: ".875rem",
          lineHeight: 1.8,
          transition: "color .3s",
        }}
      >
        {item.description}
      </p>
    </div>
  );
}

// ─── StatPill ─────────────────────────────────────────────────
function StatPill({ value, label, icon: Icon, delay, visible }) {
  return (
    <div
      style={{
        ...(visible
          ? { animation: `fadeUp 0.6s ease both`, animationDelay: `${delay}s` }
          : { opacity: 0 }),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px 24px",
        background: C.white,
        borderRadius: 22,
        border: `1.5px solid ${C.cardBorder}`,
        boxShadow: "0 4px 24px rgba(30,42,56,.07)",
        flex: "1 1 160px",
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
          marginBottom: 14,
        }}
      >
        <Icon size={22} color={C.red} />
      </div>
      <div
        style={{
          fontFamily: F.playfair,
          fontSize: "2rem",
          fontWeight: 800,
          color: C.navy,
          lineHeight: 1,
          marginBottom: 6,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: ".78rem",
          color: C.lightGray,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
}

// ─── About Page ───────────────────────────────────────────────
const About = () => {
  const waMessage = encodeURIComponent(
    "Hello, I would like to book an appointment at Shanti Dental Multispeciality Centre – Best Dental Clinic in Patna.",
  );

  const [heroRef, heroVis] = useInView(0.05);
  const [statsRef, statsVis] = useInView(0.1);
  const [storyRef, storyVis] = useInView(0.1);
  const [whyRef, whyVis] = useInView(0.05);
  const [servRef, servVis] = useInView(0.1);
  const [ctaRef, ctaVis] = useInView(0.1);

  return (
    <div style={{ fontFamily: F.dm, overflowX: "hidden", background: C.bg }}>
      {/* ── SEO JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            name: "Shanti Dental Multispeciality Centre – Best Dental Clinic in Patna",
            description:
              "Shanti Dental Multispeciality Centre (SMDC) is the best dental clinic in Patna, Bihar. Led by Dr. Pranay Kumar, our best dental doctors offer orthodontics, Invisalign, oral surgery, implants and complete family dental care.",
            url: typeof window !== "undefined" ? window.location.origin : "",
            foundingDate: "2010",
            numberOfEmployees: { "@type": "QuantitativeValue", value: "10" },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Patna",
              addressRegion: "Bihar",
              addressCountry: "IN",
            },
            telephone: "+919555140253",
            medicalSpecialty: [
              "Orthodontics",
              "Oral Surgery",
              "General Dentistry",
              "Paediatric Dentistry",
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "500",
            },
          }),
        }}
      />

      {/* ══════════════ HERO ══════════════ */}
      <section
        ref={heroRef}
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 60%, #233040 100%)`,
          padding: "120px 48px 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background texture circles */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -120,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(231,76,60,.15) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,.04) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "45%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(231,76,60,.06) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 72,
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* LEFT */}
          <div
            style={
              heroVis
                ? { animation: "fadeLeft 0.7s ease both" }
                : { opacity: 0 }
            }
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(231,76,60,.18)",
                color: "#f87171",
                fontSize: ".82rem",
                fontWeight: 700,
                padding: "7px 16px",
                borderRadius: 50,
                marginBottom: 28,
                letterSpacing: ".04em",
              }}
            >
              <Sparkles size={13} /> Best Dental Clinic in Patna
            </div>

            <h1
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(2.2rem,4vw,3.4rem)",
                fontWeight: 800,
                color: C.white,
                lineHeight: 1.15,
                marginBottom: 22,
              }}
            >
              Patna's Most Trusted
              <br />
              <span style={{ color: C.red }}>Dental Care</span> Since 2010
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.65)",
                fontSize: "1.05rem",
                lineHeight: 1.85,
                marginBottom: 16,
                maxWidth: 480,
              }}
            >
              Shanti Dental Multispeciality Centre (SMDC) is the{" "}
              <strong style={{ color: "rgba(255,255,255,.9)" }}>
                best dental clinic in Patna
              </strong>
              , led by Dr. Pranay Kumar — a distinguished orthodontist and
              director of SMDC with 15+ years of clinical excellence.
            </p>
            <p
              style={{
                color: "rgba(255,255,255,.55)",
                fontSize: ".95rem",
                lineHeight: 1.8,
                marginBottom: 40,
                maxWidth: 480,
              }}
            >
              From braces and Invisalign to oral surgery and complete family
              dental care — our AIIMS-trained dental doctors are here for every
              smile in Bihar.
            </p>

            <div
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                marginBottom: 48,
              }}
            >
              <a
                href={`https://wa.me/919555140253?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: C.red,
                  color: C.white,
                  padding: "14px 28px",
                  borderRadius: 50,
                  fontSize: ".95rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0 6px 20px rgba(231,76,60,.45)",
                  transition: "all .25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 28px rgba(231,76,60,.55)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(231,76,60,.45)";
                }}
              >
                Book Appointment <ArrowRight size={14} />
              </a>
              <a
                href="tel:9555140253"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  border: "1.8px solid rgba(255,255,255,.3)",
                  color: C.white,
                  padding: "13px 26px",
                  borderRadius: 50,
                  fontSize: ".95rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "all .25s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,.1)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <Phone size={15} /> Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[
                "AIIMS-Trained Doctors",
                "ISO-Certified Clinic",
                "15+ Yrs Trusted Care",
              ].map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "rgba(255,255,255,.55)",
                    fontSize: ".8rem",
                    fontWeight: 500,
                  }}
                >
                  <CheckCircle2 size={13} color={C.red} /> {b}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — image */}
          <div
            style={
              heroVis
                ? {
                    animation: "fadeRight 0.7s ease 0.15s both",
                    position: "relative",
                  }
                : { opacity: 0, position: "relative" }
            }
          >
            <div
              style={{
                borderRadius: 30,
                overflow: "hidden",
                boxShadow: "0 40px 100px rgba(0,0,0,.5)",
                position: "relative",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1080"
                alt="Best Dental Clinic in Patna – Shanti Dental Multispeciality Centre SMDC"
                style={{
                  width: "100%",
                  height: 460,
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(15,23,42,.4) 0%, transparent 60%)",
                }}
              />
              {/* Label overlay */}
              <div
                style={{
                  position: "absolute",
                  bottom: 24,
                  left: 24,
                  background: "rgba(255,255,255,.12)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,.2)",
                  borderRadius: 14,
                  padding: "12px 18px",
                  color: C.white,
                  fontSize: ".85rem",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <MapPin size={14} color={C.red} /> Patna, Bihar · Est. 2010
              </div>
            </div>

            {/* Floating stat card */}
            <div
              style={{
                position: "absolute",
                bottom: -24,
                left: -28,
                background: C.white,
                borderRadius: 20,
                padding: "20px 26px",
                boxShadow: "0 16px 48px rgba(0,0,0,.22)",
                display: "flex",
                gap: 24,
                zIndex: 2,
              }}
            >
              {[
                ["10K+", "Patients"],
                ["98%", "Satisfaction"],
                ["15+", "Years"],
              ].map(([val, lbl], i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: F.playfair,
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      color: i === 1 ? C.red : C.navy,
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{
                      fontSize: ".7rem",
                      color: C.lightGray,
                      marginTop: 3,
                      fontWeight: 500,
                    }}
                  >
                    {lbl}
                  </div>
                </div>
              ))}
            </div>

            {/* Top-right badge */}
            <div
              style={{
                position: "absolute",
                top: -16,
                right: -16,
                background: C.red,
                color: C.white,
                borderRadius: 16,
                padding: "12px 18px",
                boxShadow: "0 8px 24px rgba(231,76,60,.4)",
                fontSize: ".8rem",
                fontWeight: 700,
                textAlign: "center",
                lineHeight: 1.4,
              }}
            >
              #1 Dental
              <br />
              Clinic Patna
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ STATS BAR ══════════════ */}
      <section
        ref={statsRef}
        style={{
          background: C.offWhite,
          padding: "64px 48px",
          borderBottom: `1px solid ${C.cardBorder}`,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {stats.map((s, i) => (
            <StatPill
              key={i}
              value={s.value}
              label={s.label}
              icon={s.icon}
              delay={i * 0.1}
              visible={statsVis}
            />
          ))}
        </div>
      </section>

      {/* ══════════════ ABOUT SMDC — SEO SECTION ══════════════ */}
      <section style={{ background: C.white, padding: "96px 48px" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 72,
            alignItems: "center",
          }}
        >
          {/* Text */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.redBg,
                color: C.red,
                fontSize: ".82rem",
                fontWeight: 700,
                padding: "7px 18px",
                borderRadius: 50,
                marginBottom: 20,
              }}
            >
              <Heart size={13} /> About SMDC
            </div>
            <h2
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.9rem,3vw,2.7rem)",
                fontWeight: 800,
                color: C.navy,
                lineHeight: 1.22,
                marginBottom: 20,
              }}
            >
              The Best Dental Clinic
              <br />
              in Patna, Bihar
            </h2>
            <div
              style={{
                width: 64,
                height: 4,
                background: C.red,
                borderRadius: 2,
                marginBottom: 24,
              }}
            />

            <p
              style={{
                color: C.gray,
                lineHeight: 1.9,
                fontSize: "1rem",
                marginBottom: 18,
              }}
            >
              <strong style={{ color: C.navy }}>
                Shanti Dental Multispeciality Centre (SMDC)
              </strong>{" "}
              is widely recognised as the{" "}
              <strong style={{ color: C.navy }}>
                best dental clinic in Patna
              </strong>
              . Founded in 2010 by{" "}
              <strong style={{ color: C.navy }}>Dr. Pranay Kumar</strong> — a
              distinguished orthodontist and director of SMDC — the clinic has
              grown from a single chair to a fully equipped, 5-bay
              multispeciality centre serving thousands of families across Bihar.
            </p>
            <p
              style={{
                color: C.gray,
                lineHeight: 1.9,
                fontSize: "1rem",
                marginBottom: 24,
              }}
            >
              Our team of{" "}
              <strong style={{ color: C.navy }}>
                best dental doctors in Patna
              </strong>{" "}
              includes AIIMS-trained orthodontists, oral surgeons, and general
              dentists committed to evidence-based, painless, and affordable
              dental treatment. Whether you need braces, Invisalign, implants,
              or a child's first dental visit, SMDC is the
              <strong style={{ color: C.navy }}> dental doctor</strong>{" "}
              destination for all of Patna.
            </p>

            {[
              "AIIMS-trained orthodontist & director leading the clinic",
              "Specialised in Invisalign, braces & dentofacial orthopedics",
              "Paediatric treatment starting from 7 years of age",
              "Flexible morning & evening appointments, 6 days a week",
              "Over 25,000 procedures completed successfully",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                <CheckCircle2
                  size={17}
                  color={C.red}
                  style={{ flexShrink: 0, marginTop: 2 }}
                />
                <span
                  style={{ color: "#444", fontSize: ".93rem", lineHeight: 1.6 }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Image + quote card */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: 26,
                overflow: "hidden",
                boxShadow: "0 24px 64px rgba(30,42,56,.14)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1666214277730-f8e8e50e9a2e?q=80&w=1080"
                alt="Best Dental Doctor in Patna – Dr. Pranay Kumar at SMDC Clinic"
                style={{
                  width: "100%",
                  height: 360,
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            {/* Quote card */}
            <div
              style={{
                position: "absolute",
                bottom: -28,
                right: -20,
                background: C.navy,
                borderRadius: 20,
                padding: "22px 24px",
                maxWidth: 260,
                boxShadow: "0 16px 44px rgba(30,42,56,.3)",
              }}
            >
              <Quote size={22} color={C.red} style={{ marginBottom: 10 }} />
              <p
                style={{
                  color: "rgba(255,255,255,.85)",
                  fontSize: ".83rem",
                  lineHeight: 1.7,
                  marginBottom: 14,
                }}
              >
                "Our mission is simple — give every patient in Patna the smile
                they deserve, with care that lasts a lifetime."
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    background: C.red,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: ".85rem",
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  P
                </div>
                <div>
                  <div
                    style={{
                      color: C.white,
                      fontSize: ".82rem",
                      fontWeight: 700,
                    }}
                  >
                    Dr. Pranay Kumar
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,.45)",
                      fontSize: ".72rem",
                    }}
                  >
                    Director, SMDC · Best Dental Doctor Patna
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ OUR STORY TIMELINE ══════════════ */}
      <section
        ref={storyRef}
        style={{ background: C.bg, padding: "96px 48px" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              textAlign: "center",
              marginBottom: 72,
              ...(storyVis
                ? { animation: "fadeUp 0.6s ease both" }
                : { opacity: 0 }),
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.redBg,
                color: C.red,
                fontSize: ".82rem",
                fontWeight: 700,
                padding: "7px 18px",
                borderRadius: 50,
                marginBottom: 18,
              }}
            >
              <Sparkles size={13} /> Our Journey
            </div>
            <h2
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.9rem,3vw,2.7rem)",
                fontWeight: 800,
                color: C.navy,
                marginBottom: 12,
              }}
            >
              15 Years of Building Smiles in Patna
            </h2>
            <div
              style={{
                width: 64,
                height: 4,
                background: C.red,
                borderRadius: 2,
                margin: "0 auto 16px",
              }}
            />
            <p
              style={{
                fontSize: ".98rem",
                color: C.gray,
                maxWidth: 560,
                margin: "0 auto",
                lineHeight: 1.8,
              }}
            >
              From a single-chair setup to Patna's best dental clinic — our
              journey has always been guided by one purpose: your smile.
            </p>
          </div>

          {/* Timeline — horizontal cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: 0,
              ...(storyVis
                ? { animation: "fadeUp 0.6s ease 0.15s both" }
                : { opacity: 0 }),
            }}
          >
            {milestones.map((m, i) => (
              <div key={i} style={{ position: "relative", paddingTop: 32 }}>
                {/* Connector line */}
                {i < milestones.length - 1 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 52,
                      left: "50%",
                      width: "100%",
                      height: 2,
                      background: `linear-gradient(to right, ${C.red}, ${C.cardBorder})`,
                      zIndex: 0,
                    }}
                  />
                )}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 1,
                    padding: "0 16px",
                  }}
                >
                  {/* Year dot */}
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: i === milestones.length - 1 ? C.red : C.white,
                      border: `2.5px solid ${C.red}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 16px rgba(231,76,60,.2)",
                      marginBottom: 16,
                    }}
                  >
                    {i === milestones.length - 1 ? (
                      <Star size={18} color={C.white} fill={C.white} />
                    ) : (
                      <div
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: C.red,
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: F.playfair,
                      fontSize: "1.2rem",
                      fontWeight: 800,
                      color: C.red,
                      marginBottom: 8,
                    }}
                  >
                    {m.year}
                  </div>
                  <p
                    style={{
                      color: C.gray,
                      fontSize: ".82rem",
                      lineHeight: 1.7,
                      textAlign: "center",
                    }}
                  >
                    {m.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ WHY CHOOSE US ══════════════ */}
      <section
        ref={whyRef}
        style={{
          background: C.white,
          padding: "96px 48px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(231,76,60,.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(30,42,56,.04) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div
            style={{
              textAlign: "center",
              marginBottom: 72,
              ...(whyVis
                ? { animation: "fadeUp 0.6s ease both" }
                : { opacity: 0 }),
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.redBg,
                color: C.red,
                fontSize: ".82rem",
                fontWeight: 700,
                padding: "7px 18px",
                borderRadius: 50,
                marginBottom: 18,
              }}
            >
              <Star size={13} fill={C.red} /> Why We're the Best Dental Clinic
              in Patna
            </div>
            <h2
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.9rem,3vw,2.7rem)",
                fontWeight: 800,
                color: C.navy,
                marginBottom: 12,
              }}
            >
              What Sets SMDC Apart
            </h2>
            <div
              style={{
                width: 64,
                height: 4,
                background: C.red,
                borderRadius: 2,
                margin: "0 auto 16px",
              }}
            />
            <p
              style={{
                fontSize: ".98rem",
                color: C.gray,
                maxWidth: 600,
                margin: "0 auto",
                lineHeight: 1.8,
              }}
            >
              We combine AIIMS-trained expertise, advanced technology, and
              genuine patient-first care — giving you a dental experience unlike
              any other in Patna.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {whyUs.map((item, i) => (
              <WhyCard key={i} item={item} index={i} visible={whyVis} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SERVICES LIST ══════════════ */}
      <section
        ref={servRef}
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)`,
          padding: "96px 48px",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 72,
            alignItems: "center",
          }}
        >
          <div
            style={
              servVis
                ? { animation: "fadeLeft 0.6s ease both" }
                : { opacity: 0 }
            }
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(231,76,60,.18)",
                color: "#f87171",
                fontSize: ".82rem",
                fontWeight: 700,
                padding: "7px 16px",
                borderRadius: 50,
                marginBottom: 20,
              }}
            >
              <Activity size={13} /> Our Services
            </div>
            <h2
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.9rem,3vw,2.7rem)",
                fontWeight: 800,
                color: C.white,
                lineHeight: 1.22,
                marginBottom: 16,
              }}
            >
              Complete Dental Care
              <br />
              Under One Roof
            </h2>
            <div
              style={{
                width: 64,
                height: 4,
                background: C.red,
                borderRadius: 2,
                marginBottom: 20,
              }}
            />
            <p
              style={{
                color: "rgba(255,255,255,.6)",
                lineHeight: 1.85,
                fontSize: ".97rem",
                marginBottom: 32,
              }}
            >
              As the{" "}
              <strong style={{ color: "rgba(255,255,255,.9)" }}>
                best dental clinic in Patna
              </strong>
              , SMDC offers a full spectrum of dental treatments — from routine
              check-ups to complex oral surgery — handled by the{" "}
              <strong style={{ color: "rgba(255,255,255,.9)" }}>
                best dental doctors in Bihar
              </strong>
              .
            </p>
            <a
              href={`https://wa.me/919555140253?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.red,
                color: C.white,
                padding: "14px 28px",
                borderRadius: 50,
                fontSize: ".95rem",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(231,76,60,.4)",
                transition: "all .25s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              Book a Consultation <ArrowRight size={14} />
            </a>
          </div>

          <div
            style={
              servVis
                ? { animation: "fadeRight 0.6s ease 0.15s both" }
                : { opacity: 0 }
            }
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              {services.map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    background: "rgba(255,255,255,.06)",
                    borderRadius: 12,
                    padding: "12px 16px",
                    border: "1px solid rgba(255,255,255,.1)",
                    transition: "background .2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "rgba(231,76,60,.18)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "rgba(255,255,255,.06)")
                  }
                >
                  <ChevronRight
                    size={14}
                    color={C.red}
                    style={{ flexShrink: 0 }}
                  />
                  <span
                    style={{
                      color: "rgba(255,255,255,.8)",
                      fontSize: ".85rem",
                      fontWeight: 500,
                    }}
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section ref={ctaRef} style={{ background: C.bg, padding: "96px 48px" }}>
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            textAlign: "center",
            ...(ctaVis
              ? { animation: "fadeUp 0.6s ease both" }
              : { opacity: 0 }),
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: C.redBg,
              color: C.red,
              fontSize: ".82rem",
              fontWeight: 700,
              padding: "7px 18px",
              borderRadius: 50,
              marginBottom: 24,
            }}
          >
            <Smile size={13} /> Ready for Your Best Smile?
          </div>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(1.9rem,3vw,2.7rem)",
              fontWeight: 800,
              color: C.navy,
              marginBottom: 16,
              lineHeight: 1.22,
            }}
          >
            Visit the Best Dental Clinic
            <br />
            in Patna Today
          </h2>
          <p
            style={{
              color: C.gray,
              fontSize: "1rem",
              lineHeight: 1.85,
              maxWidth: 620,
              margin: "0 auto 36px",
            }}
          >
            Book your appointment with the{" "}
            <strong style={{ color: C.navy }}>
              best dental doctor in Patna
            </strong>{" "}
            — Dr. Pranay Kumar and our specialist team at SMDC are ready to give
            you the smile you deserve. Same-day consultations available.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 36,
            }}
          >
            <a
              href={`https://wa.me/919555140253?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: C.red,
                color: C.white,
                padding: "15px 32px",
                borderRadius: 50,
                fontSize: "1rem",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 6px 22px rgba(231,76,60,.4)",
                transition: "all .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 30px rgba(231,76,60,.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow =
                  "0 6px 22px rgba(231,76,60,.4)";
              }}
            >
              Book on WhatsApp <ArrowRight size={15} />
            </a>
            <a
              href="tel:9555140253"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: `2px solid ${C.navy}`,
                color: C.navy,
                padding: "14px 30px",
                borderRadius: 50,
                fontSize: "1rem",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = C.navy;
                e.currentTarget.style.color = C.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = C.navy;
              }}
            >
              <Phone size={15} /> 9555140253
            </a>
          </div>

          {/* SEO keyword tags */}
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {[
              "Best Dental Clinic in Patna",
              "Best Dental Doctor Patna",
              "Orthodontist Patna",
              "Dental Clinic Bihar",
              "Invisalign Patna",
              "Braces Specialist Patna",
            ].map((kw) => (
              <span
                key={kw}
                style={{
                  background: C.white,
                  color: C.gray,
                  fontSize: ".78rem",
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: 50,
                  border: `1px solid ${C.cardBorder}`,
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── keyframes ── */}
      <style>{`
        @keyframes fadeUp    { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:none } }
        @keyframes fadeLeft  { from { opacity:0; transform:translateX(-32px) } to { opacity:1; transform:none } }
        @keyframes fadeRight { from { opacity:0; transform:translateX(32px) } to { opacity:1; transform:none } }
        @keyframes scaleIn   { from { opacity:0; transform:scale(.94) } to { opacity:1; transform:none } }
      `}</style>
    </div>
  );
};

export default About;
