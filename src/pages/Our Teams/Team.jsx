import { useState } from "react";
import {
  Stethoscope,
  GraduationCap,
  X,
  ChevronDown,
  Phone,
  Mail,
} from "lucide-react";
import { C, F, doctors } from "../Home/constants";
import { anim, useInView } from "../Home/Utils";

// ─── SEO: JSON-LD Structured Data ─────────────────────────────
function DoctorStructuredData({ doctor, detail }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description: detail.about,
    medicalSpecialty: doctor.specialty,
    hasCredential: detail.education.map((e) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: e.degree,
      recognizedBy: { "@type": "Organization", name: e.college },
    })),
    availableService: detail.specializations.map((s) => ({
      "@type": "MedicalTherapy",
      name: s,
    })),
    telephone: detail.phone,
    email: detail.email,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── Extended doctor details ───────────────────────────────────
const doctorDetails = [
  {
    experience: "15+ Years",
    languages: "Hindi, English",
    availability: "Mon – Sat, 10AM – 8PM",
    specializations: [
      "Child & Adult Orthodontics",
      "Dentofacial Orthopedics",
      "Metal Braces",
      "Invisible Lingual Braces",
      "Invisalign",
    ],
    education: [
      { degree: "BDS", college: "Patna Dental College", year: "2010" },
      { degree: "MDS – Orthodontics", college: "AIIMS Patna", year: "2014" },
    ],
    about:
      "Dr. Pranay Kumar is a distinguished orthodontist and Director of Shanti Dental Multispeciality Centre (SMDC) with over 15 years of clinical experience. As the best dental doctor in Patna, he is a specialist consultant in child & adult orthodontics, dentofacial orthopedics, braces treatment, invisible lingual braces, and Invisalign. He treats children for jaw growth problems as early as 7 years of age. His patient-first approach and precision make him the top choice at the best dental clinic in Patna, Bihar.",
    phone: "9555140253",
    email: "drpranaykumar2015@gmail.com",
  },
  {
    experience: "8+ Years",
    languages: "Hindi, English, Bhojpuri",
    availability: "Mon – Sat, 10AM – 1PM",
    specializations: [
      "Preventive Dentistry",
      "Teeth Cleaning",
      "Fillings",
      "Paediatric Care",
      "Smile Makeovers",
    ],
    education: [
      {
        degree: "BDS",
        college: "Rajendra Institute of Medical Sciences",
        year: "2015",
      },
    ],
    about:
      "Dr. (Mrs.) Surabhi Narayan is a distinguished orthodontist and Director of Shanti Dental Multispeciality Centre (SMDC) with over 15 years of clinical experience. As the best dental doctor in Patna, he is a specialist consultant in child & adult orthodontics, dentofacial orthopedics, braces treatment, invisible lingual braces, and Invisalign. He treats children for jaw growth problems as early as 7 years of age. His patient-first approach and precision make him the top choice at the best dental clinic in Patna, Bihar.",
    phone: "9555140253",
    email: "drpranaykumar2015@gmail.com",
  },
  {
    experience: "12+ Years",
    languages: "Hindi, English",
    availability: "Mon – Sat, 5PM – 8PM",
    specializations: [
      "Dental Implants",
      "Jaw Fractures",
      "Wisdom Tooth Removal",
      "Cleft Lip & Palate",
      "Facial Trauma",
    ],
    education: [
      { degree: "BDS", college: "Patna Dental College", year: "2008" },
      {
        degree: "MDS – Oral & Maxillofacial Surgery",
        college: "AIIMS New Delhi",
        year: "2013",
      },
    ],
    about:
      "Dr. Praveen Kumar is a highly skilled oral & maxillofacial surgeon with over 15 years of experience in his field. He is an esteemed practitioner known for his expertise in surgical procedures related to mouth, jaw & face, making significant contributions to the treatment of complex conditions in these areas. He is committed to delivering exceptional care tailored to each patient's unique needs, striving to achieve the best possible outcomes. Whether performing routine procedures or complex surgeries, he employs the latest techniques & technologies to ensure optimal results while prioritizing patient safety. Dr. Praveen is a trusted leader in the field of oral & maxillofacial surgery, making him a valuable resource for those seeking specialized dental & surgical care.",
    phone: "9555140253",
    email: "drpranaykumar2015@gmail.com",
  },
];

// ─── Doctor Card ───────────────────────────────────────────────
function DoctorCard({ doctor, index, inView, isSelected, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      aria-label={`Doctor profile: ${doctor.name}`}
      itemScope
      itemType="https://schema.org/Physician"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        ...(inView
          ? {
              animation: `scaleIn 0.55s cubic-bezier(0.22,1,0.36,1) both`,
              animationDelay: `${index * 0.1}s`,
            }
          : { opacity: 0 }),
        background: isSelected ? C.navy : C.lightGray,
        borderRadius: 24,
        overflow: "hidden",
        border: `2px solid ${isSelected ? C.red : hovered ? C.red : C.cardBorder}`,
        boxShadow: isSelected
          ? "0 24px 60px rgba(30,42,56,.35)"
          : hovered
            ? "0 20px 50px rgba(30,42,56,.15)"
            : "0 4px 20px rgba(30,42,56,.08)",
        transform: hovered || isSelected ? "translateY(-8px)" : "translateY(0)",
        transition: "all .3s ease",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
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
          alt={`${doctor.name} – Best Dental Doctor in Patna – ${doctor.specialty}`}
          loading="lazy"
          width="400"
          height="280"
          itemProp="image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block",
            transform: hovered || isSelected ? "scale(1.05)" : "scale(1)",
            transition: "transform .4s",
          }}
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&size=400&background=1E2A38&color=ffffff`;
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
        {/* Specialty badge */}
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: C.red,
            color: "#fff",
            padding: "6px 14px",
            borderRadius: 50,
            fontSize: ".78rem",
            fontWeight: 700,
          }}
        >
          <span itemProp="medicalSpecialty">{doctor.specialty}</span>
        </div>

        {isSelected && (
          <div
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
              background: C.red,
              color: "#fff",
              padding: "6px 14px",
              borderRadius: 50,
              fontSize: ".75rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <ChevronDown size={12} /> View Profile Below
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "24px", flex: 1 }}>
        <h3
          itemProp="name"
          style={{
            fontFamily: F.playfair,
            fontSize: "1.2rem",
            fontWeight: 800,
            color: isSelected ? C.red : "#ffffff",
            marginBottom: 8,
          }}
        >
          {doctor.name}
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <GraduationCap size={15} color={C.red} />
          <span
            itemProp="hasCredential"
            style={{ fontSize: ".82rem", color: "rgba(255,255,255,.75)" }}
          >
            {doctor.qualification}
          </span>
        </div>

        <p
          style={{
            fontSize: ".875rem",
            color: "rgb(60, 0, 255)",
            lineHeight: 1.65,
          }}
        >
          {doctor.description}
        </p>

        <div
          style={{
            marginTop: 20,
            width: "100%",
            background: isSelected ? C.red : hovered ? C.red : C.redBg,
            color: isSelected || hovered ? "#fff" : C.red,
            border: "none",
            padding: "12px 0",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: ".9rem",
            textAlign: "center",
            transition: "all .25s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          {isSelected ? "Profile Loaded ↓" : "See Details"}
        </div>
      </div>
    </article>
  );
}

// ─── ContactItem ───────────────────────────────────────────────
function ContactItem({ iconComponent: IconComp, label, value, href }) {
  return (
    <a
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 18px",
        borderRadius: 14,
        background: "#f7f9fc",
        border: `1px solid ${C.cardBorder}`,
        textDecoration: "none",
        marginBottom: 12,
        transition: "box-shadow .2s, transform .2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(30,42,56,.1)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "";
        e.currentTarget.style.transform = "";
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: C.redBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <IconComp size={17} color={C.red} />
      </div>
      <div>
        <div style={{ fontSize: ".72rem", color: "#888", marginBottom: 2 }}>
          {label}
        </div>
        <div style={{ fontSize: ".88rem", fontWeight: 600, color: "#1E2A38" }}>
          {value}
        </div>
      </div>
    </a>
  );
}

// ─── DoctorDetailPanel ─────────────────────────────────────────
function DoctorDetailPanel({ doctor, detail, onClose }) {
  return (
    <section
      aria-label={`Full profile of ${doctor.name}`}
      itemScope
      itemType="https://schema.org/Physician"
      style={{
        background: "#ffffff",
        borderRadius: 28,
        border: `1.5px solid ${C.cardBorder}`,
        boxShadow: "0 24px 80px rgba(30,42,56,.12)",
        overflow: "hidden",
        animation: "fadeUp 0.5s ease both",
        marginTop: 40,
      }}
    >
      <DoctorStructuredData doctor={doctor} detail={detail} />

      {/* ── Top Banner (dark bg) ── */}
      <div
        style={{
          background: `linear-gradient(135deg, #2d3f52 100%)`,
          padding: "40px 48px",
          display: "flex",
          gap: 32,
          alignItems: "center",
          flexWrap: "wrap",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close doctor profile"
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgb(8, 8, 8)",
            border: "1px solid rgb(253, 7, 7)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "background .2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgb(255, 0, 0)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgb(0, 0, 0)")
          }
        >
          <X size={16} />
        </button>

        <div
          style={{
            width: 110,
            height: 110,
            borderRadius: "50%",
            overflow: "hidden",
            border: `3px solid ${C.red}`,
            flexShrink: 0,
          }}
        >
          <img
            src={doctor.image}
            alt={`${doctor.name} – Best Dental Doctor in Patna – ${doctor.specialty} Specialist`}
            itemProp="image"
            width="110"
            height="110"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
            }}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&size=200&background=1E2A38&color=ffffff`;
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "inline-block",
              background: C.red,
              color: "#fff",
              fontSize: ".75rem",
              fontWeight: 700,
              padding: "4px 14px",
              borderRadius: 50,
              marginBottom: 10,
            }}
          >
            <span itemProp="medicalSpecialty">{doctor.specialty}</span>
          </div>
          <h2
            itemProp="name"
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(1.5rem,2.5vw,2rem)",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: 6,
            }}
          >
            {doctor.name}
          </h2>
          <p
            itemProp="hasCredential"
            style={{ color: "rgb(1, 1, 255)", fontSize: ".9rem" }}
          >
            {doctor.qualification}
          </p>

          <div
            style={{
              display: "flex",
              gap: 24,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            {[
              ["Experience", detail.experience],
              ["Languages", detail.languages],
              ["Availability", detail.availability],
            ].map(([label, val]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: ".72rem",
                    color: "rgb(255, 9, 9)",
                    marginBottom: 2,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{ fontSize: ".88rem", fontWeight: 600, color: "#fff" }}
                >
                  {val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Body (white bg) ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
        {/* LEFT */}
        <div
          style={{
            padding: "36px 40px",
            borderRight: `1px solid ${C.cardBorder}`,
            background: "#ffffff",
          }}
        >
          <h4
            style={{
              fontFamily: F.playfair,
              fontSize: "1.1rem",
              fontWeight: 700,
              color: C.red,
              marginBottom: 14,
            }}
          >
            About
          </h4>
          <p
            itemProp="description"
            style={{
              color: "#555",
              lineHeight: 1.8,
              fontSize: ".92rem",
              marginBottom: 32,
            }}
          >
            {detail.about}
          </p>

          <h4
            style={{
              fontFamily: F.playfair,
              fontSize: "1.1rem",
              fontWeight: 700,
              color: C.red,
              marginBottom: 16,
            }}
          >
            Education &amp; Qualifications
          </h4>
          {detail.education.map((edu, idx) => (
            <div
              key={idx}
              itemScope
              itemType="https://schema.org/EducationalOccupationalCredential"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: C.redBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={18} color={C.red} />
              </div>
              <div>
                <div
                  itemProp="credentialCategory"
                  style={{
                    fontWeight: 700,
                    fontSize: ".9rem",
                    color: C.navyLight,
                  }}
                >
                  {edu.degree}
                </div>
                <div style={{ fontSize: ".8rem", color: "#777" }}>
                  <span itemProp="recognizedBy">{edu.college}</span> ·{" "}
                  {edu.year}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div style={{ padding: "36px 40px", background: "#ffffff" }}>
          <h4
            style={{
              fontFamily: F.playfair,
              fontSize: "1.1rem",
              fontWeight: 700,
              color: C.red,
              marginBottom: 16,
            }}
          >
            Areas of Specialization
          </h4>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 36,
            }}
          >
            {detail.specializations.map((s, idx) => (
              <span
                key={idx}
                itemProp="availableService"
                style={{
                  background: C.redBg,
                  color: C.red,
                  fontSize: ".8rem",
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: 50,
                }}
              >
                {s}
              </span>
            ))}
          </div>

          <h4
            style={{
              fontFamily: F.playfair,
              fontSize: "1.1rem",
              fontWeight: 700,
              color: C.red,
              marginBottom: 16,
            }}
          >
            Book an Appointment
          </h4>

          <ContactItem
            iconComponent={Phone}
            label="Call Us"
            value={detail.phone}
            href={`tel:${detail.phone}`}
          />
          <ContactItem
            iconComponent={Mail}
            label="Email"
            value={detail.email}
            href={`mailto:${detail.email}`}
          />

          <a
            href={`https://wa.me/91${detail.phone}?text=${encodeURIComponent(
              `Hello, I want to book an appointment with ${doctor.name} at the Best Dental Clinic in Patna – SMDC.`,
            )}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Book appointment with ${doctor.name} – Best Dental Doctor in Patna – on WhatsApp`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginTop: 8,
              background: "#25D366",
              color: "#fff",
              padding: "13px 0",
              borderRadius: 14,
              fontWeight: 700,
              fontSize: ".95rem",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(37,211,102,.3)",
              transition: "transform .2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book Appointment with {doctor.name.split(" ")[0]}
          </a>
        </div>
      </div>

      {/* ── Why Choose — SEO Content Block ── */}
      <div
        style={{
          borderTop: `1px solid ${C.cardBorder}`,
          padding: "40px 48px",
          background: "#20244f",
        }}
      >
        <h3
          style={{
            fontFamily: F.playfair,
            fontSize: "1.15rem",
            fontWeight: 700,
            color: "#ffffff", // FIX: was C.navy — invisible on dark #20244f bg
            marginBottom: 12,
          }}
        >
          Why Choose {doctor.name} – Best Dental Doctor in Patna?
        </h3>
        <p
          style={{
            color: "#fff",
            lineHeight: 1.85,
            fontSize: ".91rem",
            maxWidth: 860,
          }}
        >
          {detail.about} With {detail.experience} of hands-on clinical
          experience and fluency in {detail.languages},{" "}
          {doctor.name.split(" ")[0]} ensures every patient at our best dental
          clinic in Patna feels heard and comfortable. Available{" "}
          {detail.availability}, SMDC offers flexible scheduling for families
          and working professionals. Whether you need{" "}
          {detail.specializations.slice(0, 3).join(", ")}, or other advanced
          dental treatments in Patna, you're in expert hands.
        </p>

        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}
        >
          {[
            `Best ${doctor.specialty} in Patna`,
            `${detail.experience} Clinical Experience`,
            "Best Dental Clinic in Patna",
            "Best Dental Doctor Patna",
            "Top Dental Doctor Bihar",
            "Affordable Dental Care Patna",
            "Family Dentist Patna",
          ].map((kw) => (
            <span
              key={kw}
              style={{
                background: "#E74C3C",
                color: "#ffffff", // FIX: was C.navy — poor contrast on red bg
                fontSize: ".78rem",
                fontWeight: 600,
                padding: "5px 13px",
                borderRadius: 50,
                border: `1px solid rgba(255,255,255,.25)`,
              }}
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Team Page ─────────────────────────────────────────────────
export default function Team() {
  const [cardsRef, cardsVisible] = useInView(0.05);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleCardClick = (idx) => {
    if (selectedIndex === idx) {
      setSelectedIndex(null);
    } else {
      setSelectedIndex(idx);
      setTimeout(() => {
        document.getElementById("doctor-detail")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  };

  return (
    <div style={{ fontFamily: F.dm, overflowX: "hidden", background: C.bg }}>
      {/* Page-level JSON-LD — SEO structured data for Best Dental Clinic in Patna */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalOrganization",
            name: "Shanti Dental Multispeciality Centre – Best Dental Clinic in Patna",
            url: typeof window !== "undefined" ? window.location.origin : "",
            description:
              "Shanti Dental Multispeciality Centre (SMDC) is the best dental clinic in Patna, Bihar. Our expert dental doctors offer orthodontics, oral surgery, preventive care, Invisalign, braces, and more.",
            medicalSpecialty: [
              "Orthodontics",
              "Oral Surgery",
              "General Dentistry",
              "Dentofacial Orthopedics",
              "Paediatric Dentistry",
            ],
            employee: doctors.map((d) => ({
              "@type": "Physician",
              name: d.name,
              hasCredential: d.qualification,
              medicalSpecialty: d.specialty,
            })),
          }),
        }}
      />

      {/* ══════════ HERO ══════════ */}
      <header
        style={{
          position: "relative",
          height: "55vh",
          minHeight: 450,
          overflow: "hidden",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?q=80&w=1600"
          alt="Best Dental Clinic in Patna – Expert Dental Team at Shanti Dental Multispeciality Centre"
          width="1600"
          height="900"
          fetchpriority="high"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgb(255, 25, 0) 0%, rgba(30,42,56,.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgb(255, 255, 255)",
              color: "#ff0808",
              fontSize: ".83rem",
              fontWeight: 600,
              padding: "7px 18px",
              borderRadius: 50,
              marginBottom: 20,
              animation: "fadeUp 0.6s ease both",
            }}
          >
            <Stethoscope size={14} /> Best Dental Doctors in Patna
          </div>

          <h1
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2.2rem,5vw,3.6rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.18,
              marginBottom: 16,
              animation: "fadeUp 0.6s ease 0.1s both",
            }}
          >
            Best Dental Clinic in Patna – Meet Our Expert Team
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,.8)",
              fontSize: "1.05rem",
              maxWidth: 560,
              lineHeight: 1.75,
              animation: "fadeUp 0.6s ease 0.2s both",
            }}
          >
            SMDC is home to the best dental doctors in Patna — AIIMS-trained
            specialists in orthodontics, oral surgery, Invisalign, braces, and
            comprehensive family dental care in Bihar.
          </p>
        </div>
      </header>

      {/* ══════════ INTRO SEO PARAGRAPH ══════════ */}
      <section
        style={{
          background: "#fff",
          padding: "48px 48px 0",
        }}
      >
        <p
          style={{
            color: "#555",
            fontSize: ".95rem",
            lineHeight: 1.9,
            maxWidth: 900,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          Looking for the <strong>best dental clinic in Patna</strong>? Shanti
          Dental Multispeciality Centre (SMDC) brings together a
          multidisciplinary team of qualified dental doctors — from
          orthodontists and oral surgeons to preventive care experts. Each of
          our <strong>best dental doctors in Patna</strong> is committed to
          evidence-based treatment, patient comfort, and long-term oral health.
          Whether you need braces, Invisalign, implants, or a simple checkup,
          our dental specialists are here to help. Browse the profiles below to
          learn more about their qualifications, specializations, and
          availability.
        </p>
      </section>

      {/* ══════════ DOCTOR CARDS ══════════ */}
      <section
        aria-label="Best Dental Doctors in Patna – Our Specialists"
        style={{ background: "#fff", padding: "60px 48px 60px" }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              textAlign: "center",
              marginBottom: 56,
              ...(cardsVisible ? anim("fadeUp", 0) : { opacity: 0 }),
            }}
          >
            <h2
              style={{
                fontFamily: F.playfair,
                fontSize: "clamp(1.8rem,3vw,2.6rem)",
                fontWeight: 800,
                color: C.red,
                marginBottom: 12,
              }}
            >
              Meet the Best Dental Doctors in Patna
            </h2>
            <p
              style={{
                color: "#777",
                fontSize: ".95rem",
                maxWidth: 600,
                margin: "12px auto 0",
                lineHeight: 1.7,
              }}
            >
              Click on any doctor's card to view their full profile,
              specializations, and book an appointment at Patna's best dental
              clinic.
            </p>
            <div
              style={{
                width: 72,
                height: 4,
                background: C.navyLight,
                borderRadius: 2,
                margin: "18px auto 0",
              }}
            />
          </div>

          {/* Cards Grid */}
          <div
            ref={cardsRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 32,
            }}
          >
            {doctors.map((doc, idx) => (
              <DoctorCard
                key={idx}
                doctor={doc}
                index={idx}
                inView={cardsVisible}
                isSelected={selectedIndex === idx}
                onClick={() => handleCardClick(idx)}
              />
            ))}
          </div>

          {/* Detail Panel */}
          {selectedIndex !== null && (
            <div id="doctor-detail">
              <DoctorDetailPanel
                doctor={doctors[selectedIndex]}
                detail={doctorDetails[selectedIndex]}
                onClose={() => setSelectedIndex(null)}
              />
            </div>
          )}
        </div>
      </section>

      {/* ══════════ FAQ SECTION ══════════ */}
      <section
        aria-label="FAQs – Best Dental Clinic in Patna"
        style={{
          background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C)",
          padding: "72px 48px",
          borderTop: `1px solid ${C.cardBorder}`,
        }}
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(1.6rem,3vw,2.2rem)",
              fontWeight: 800,
              color: "#ffffff", // FIX: was C.navy — invisible on dark gradient bg
              textAlign: "center",
              marginBottom: 40,
            }}
          >
            Frequently Asked Questions – Best Dental Clinic in Patna
          </h2>

          {[
            {
              q: "What makes SMDC the best dental clinic in Patna?",
              a: "Shanti Dental Multispeciality Centre (SMDC) is led by Dr. Pranay Kumar, a distinguished orthodontist with 15+ years of experience and the Director of SMDC. Our team includes AIIMS-trained dental doctors covering orthodontics, oral surgery, and family dental care — making us the best dental clinic in Patna for patients of all ages.",
            },
            {
              q: "Who is the best dental doctor in Patna for braces and Invisalign?",
              a: "Dr. Pranay Kumar (BDS, MDS – Orthodontics) is widely regarded as the best dental doctor in Patna for orthodontic treatments including metal braces, invisible lingual braces, Invisalign, and dentofacial orthopedics. He has 15+ years of experience and treats children from as young as 7 years.",
            },
            {
              q: "What dental specialists are available at your Patna clinic?",
              a: "Our clinic has an orthodontist (Dr. Pranay Kumar), a general dentist (Dr. Surabhi Narayan), and an oral & maxillofacial surgeon (Dr. Praveen Kumar) — covering braces, preventive care, implants, and complex oral surgeries.",
            },
            {
              q: "Are your dentists trained from reputed institutions?",
              a: "Yes. Our dental doctors hold postgraduate degrees from AIIMS Patna and AIIMS New Delhi, ensuring world-class dental treatment right here in Bihar.",
            },
            {
              q: "How can I book an appointment at the best dental clinic in Patna?",
              a: "You can book an appointment by calling us, sending an email, or using the WhatsApp booking button on each doctor's profile card. Same-day consultations are often available.",
            },
            {
              q: "Do you offer dental care for children in Patna?",
              a: "Absolutely. Dr. Pranay Kumar treats children for jaw growth problems from age 7 onwards, and Dr. Surabhi Narayan specialises in paediatric dentistry — making SMDC the best dental clinic in Patna for kids too.",
            },
            {
              q: "What are the clinic timings?",
              a: "Timings vary by doctor: morning slots (10 AM – 1 PM), full-day slots (10 AM – 8 PM), and evening slots (5 PM – 8 PM) are available Monday to Saturday.",
            },
          ].map(({ q, a }) => (
            <div
              key={q}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              style={{
                borderBottom: `1px solid rgba(255,255,255,.15)`,
                padding: "22px 0",
              }}
            >
              <h3
                itemProp="name"
                style={{
                  fontFamily: F.dm,
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#ffffff", // FIX: was C.navy — invisible on dark gradient bg
                  marginBottom: 10,
                }}
              >
                {q}
              </h3>
              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p
                  itemProp="text"
                  style={{
                    color: "rgba(255,255,255,.85)",
                    fontSize: ".92rem",
                    lineHeight: 1.8,
                  }}
                >
                  {a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
