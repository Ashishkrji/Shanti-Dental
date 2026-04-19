import { useState } from "react";
import {
  Activity,
  Sparkles,
  Heart,
  Scissors,
  ShieldCheck,
  Stethoscope,
  Wrench,
  Zap,
  Crown,
  Smile,
  Baby,
  Globe,
  ArrowRight,
  CheckCircle2,
  Clock,
  ChevronDown,
  X,
  Star,
  AlertCircle,
  Layers,
} from "lucide-react";
import { C, F } from "../Home/constants";
import { anim, useInView } from "../Home/Utils";
import Testimonials from "../Home/Testimonials";

// ─── Services Full Data ───────────────────────────────────────
const servicesData = [
  {
    icon: Activity,
    title: "Orthodontic Treatment",
    tag: "Braces",
    shortDesc:
      "Correct misaligned teeth and jaws with modern braces and clear aligners.",
    duration: "12–24 Months",
    sessions: "Monthly visits",
    overview:
      "Orthodontic treatment corrects the alignment of teeth and jaws, improving both function and appearance. We offer a range of options from traditional metal braces to modern clear aligners, customized for every age group.",
    procedures: [
      "Metal Braces – Traditional, cost-effective, highly reliable",
      "Ceramic Braces – Tooth-coloured for a discreet look",
      "Clear Aligners – Removable, nearly invisible trays",
      "Retainers – Post-treatment alignment maintenance",
      "Space Maintainers – For early childhood orthodontics",
    ],
    benefits: [
      "Improved bite and jaw alignment",
      "Straighter, more confident smile",
      "Easier cleaning and reduced decay risk",
      "Long-lasting results with proper retention",
    ],
    faqs: [
      {
        q: "At what age should orthodontic treatment start?",
        a: "Ideally between ages 10–14, but adults can also benefit greatly.",
      },
      {
        q: "Is treatment painful?",
        a: "Mild discomfort is normal after adjustments, but it fades within a few days.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    tag: "Aesthetic",
    shortDesc:
      "Enhance your smile with aesthetic dental veneers, bonding & smile makeovers.",
    duration: "1–3 Sessions",
    sessions: "Depends on procedure",
    overview:
      "Cosmetic dentistry focuses on improving the appearance of your teeth, gums, and overall smile. From simple bonding to complete smile makeovers, our specialists design treatments tailored to your aesthetic goals.",
    procedures: [
      "Dental Veneers – Thin porcelain shells for a flawless finish",
      "Composite Bonding – Quick fix for chips, gaps, and discoloration",
      "Smile Makeovers – Full aesthetic redesign of your smile",
      "Gum Contouring – Reshape gum line for better proportions",
      "Tooth Reshaping – Subtle changes for dramatic results",
    ],
    benefits: [
      "Dramatically improved smile aesthetics",
      "Boosted self-confidence and self-esteem",
      "Natural-looking, long-lasting results",
      "Minimally invasive modern techniques",
    ],
    faqs: [
      {
        q: "How long do veneers last?",
        a: "With proper care, porcelain veneers can last 10–15 years.",
      },
      {
        q: "Is cosmetic dentistry painful?",
        a: "Most procedures are comfortable with local anaesthesia. Recovery is quick.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800",
  },
  {
    icon: Heart,
    title: "Root Canal Treatment",
    tag: "Endodontics",
    shortDesc:
      "Painless, single-sitting root canal therapy to save your natural teeth.",
    duration: "1–2 Sessions",
    sessions: "60–90 mins each",
    overview:
      "Root canal treatment removes infected or damaged pulp from inside the tooth, relieving pain and saving the natural tooth from extraction. Our single-sitting technique ensures minimal discomfort and fast recovery.",
    procedures: [
      "Pulp Removal – Infected tissue cleaned under local anaesthesia",
      "Canal Shaping – Precise cleaning and shaping of root canals",
      "Irrigation – Thorough disinfection of the canals",
      "Obturation – Sealing with biocompatible material",
      "Crown Placement – Final protection of the treated tooth",
    ],
    benefits: [
      "Eliminates tooth pain and infection",
      "Saves your natural tooth",
      "Prevents spread of infection",
      "Restores full chewing function",
    ],
    faqs: [
      {
        q: "Is root canal treatment painful?",
        a: "With modern anaesthesia, the procedure is virtually painless.",
      },
      {
        q: "How long does recovery take?",
        a: "Most patients return to normal activity within 24–48 hours.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1666214277877-bdbc4ebcb6aa?q=80&w=800",
  },
  {
    icon: Scissors,
    title: "Wisdom Tooth Extraction",
    tag: "Oral Surgery",
    shortDesc:
      "Safe and comfortable wisdom tooth removal with minimal downtime.",
    duration: "30–60 Minutes",
    sessions: "Single visit",
    overview:
      "Wisdom teeth often cause pain, crowding, or infection when they don't have enough room to emerge properly. Our oral surgeons perform safe, minimally invasive extractions with thorough aftercare guidance.",
    procedures: [
      "X-ray & Assessment – 3D imaging to plan the extraction",
      "Local/General Anaesthesia – Based on complexity",
      "Surgical Extraction – Minimal tissue disturbance technique",
      "Suturing – Dissolvable stitches for faster healing",
      "Aftercare Guidance – Detailed post-op instructions",
    ],
    benefits: [
      "Immediate relief from pain and pressure",
      "Prevention of crowding and shifting",
      "Elimination of infection risk",
      "Quick recovery with proper care",
    ],
    faqs: [
      {
        q: "Do all wisdom teeth need removal?",
        a: "Only if they cause pain, infection, or crowding. We assess each case individually.",
      },
      {
        q: "How long is recovery?",
        a: "Most patients recover fully within 3–5 days.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1588776814546-ec7e7f1d8a4c?q=80&w=800",
  },
  {
    icon: ShieldCheck,
    title: "Dental Implants",
    tag: "Implantology",
    shortDesc:
      "One of the most advance and successful choice for replacing a single teeth or a set of teeth.",
    duration: "3–6 Months",
    sessions: "Multiple visits",
    overview:
      "Dental implants are titanium posts surgically placed into the jawbone, acting as artificial tooth roots. They provide the most natural-looking and permanent solution for missing teeth, preserving bone structure and facial appearance.",
    benefits: [
      "Improved appearance – As they are designed to look & feel like your own teeth",
      "Improved speech – poorly fitting denture slips and cause you to mumble or slur your words. Dental implant allows you to speak without worry.",
      "Improved comfort – eliminate discomfort of removable denture",
      "Easier eating – sliding dentures make chewing difficult. with implant eat with confidence & without pain",
      "Improved self esteem – Give back your smile and help you to feel better",
      "Improved oral health – Dental implant don’t require reducing other teeth. As nearby teeth are not altered, more of your teeth are left intact, improving long-term oral health",
      "Helps maintain jawbone density and facial structure",
      "Fixed solution — no slipping, no adhesives, no removal",
      "Closest replacement to natural teeth in appearance and performance",
      "Reliable long-term investment in oral health",
    ],
    procedures: [
      "Consultation & 3D Scan – Detailed bone assessment",
      "Implant Placement – Titanium post inserted into jawbone",
      "Osseointegration – 2–4 months for bone fusion",
      "Abutment Placement – Connector piece fitted",
      "Crown Fitting – Custom ceramic crown attached",
    ],
    faqs: [
      {
        q: "Am I a candidate for implants?",
        a: "Most adults with sufficient bone density qualify. We assess with a 3D scan.",
      },
      {
        q: "How long do implants last?",
        a: "With good oral hygiene, implants can last a lifetime.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800",
  },
  {
    icon: Stethoscope,
    title: "Cleft Lip & Palate",
    tag: "Maxillofacial",
    shortDesc:
      "Specialized surgical correction for cleft lip and palate conditions.",
    duration: "Surgery + Follow-ups",
    sessions: "Multi-stage treatment",
    overview:
      "Cleft lip and palate are congenital conditions requiring a coordinated, multi-disciplinary treatment approach. Our maxillofacial surgeons work with speech therapists and orthodontists to deliver comprehensive correction and rehabilitation.",
    procedures: [
      "Initial Assessment – Evaluation and treatment planning",
      "Lip Repair Surgery – Usually performed at 3–6 months",
      "Palate Closure – Typically at 9–18 months",
      "Bone Grafting – Alveolar bone graft at 8–10 years",
      "Orthodontic Coordination – Ongoing teeth alignment support",
    ],
    benefits: [
      "Restored normal eating and speech",
      "Improved facial aesthetics",
      "Better quality of life for the child",
      "Comprehensive multi-specialist care",
    ],
    faqs: [
      {
        q: "When should surgery be done?",
        a: "Lip repair typically at 3 months, palate closure at 9–18 months of age.",
      },
      {
        q: "Is treatment covered by insurance?",
        a: "Many insurance plans cover cleft treatment. We help guide you through the process.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800",
  },
  {
    icon: Wrench,
    title: "Jaw Fracture Treatment",
    tag: "Trauma Care",
    shortDesc:
      "Expert care for maxillofacial trauma, jaw fractures and injuries.",
    duration: "4–8 Weeks",
    sessions: "Immediate + follow-ups",
    overview:
      "Jaw fractures and maxillofacial trauma require immediate expert care. Our oral and maxillofacial surgeons provide emergency treatment, surgical fixation, and comprehensive rehabilitation to restore form and function.",
    procedures: [
      "Emergency Assessment – Imaging and stabilization",
      "Closed Reduction – Non-surgical realignment if possible",
      "Open Reduction & Fixation – Surgical plates and screws",
      "Intermaxillary Fixation – Jaw wiring when needed",
      "Rehabilitation – Physiotherapy and dietary guidance",
    ],
    benefits: [
      "Restoration of normal bite and function",
      "Minimal scarring with modern techniques",
      "Expert post-trauma rehabilitation",
      "24/7 emergency availability",
    ],
    faqs: [
      {
        q: "What should I do immediately after jaw injury?",
        a: "Go to an emergency dental/medical facility immediately for stabilization.",
      },
      {
        q: "How long does recovery take?",
        a: "Typically 4–8 weeks depending on fracture severity and treatment type.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800",
  },
  {
    icon: Zap,
    title: "Laser Dentistry",
    tag: "Laser",
    shortDesc:
      "Advanced laser technology for precise, painless gum and dental treatments.",
    duration: "30–60 Minutes",
    sessions: "1–3 Sessions",
    overview:
      "Laser dentistry uses focused light energy for highly precise treatments with minimal bleeding, faster healing, and often no need for anaesthesia. We use advanced diode and Er:YAG laser systems for a wide range of procedures.",
    procedures: [
      "Laser Gum Reshaping – Precise contouring with no bleeding",
      "Laser Cavity Detection – Early detection without discomfort",
      "Laser Teeth Whitening – Enhanced whitening results",
      "Soft Tissue Surgery – Frenectomy, biopsy, ulcer treatment",
      "Laser Root Canal – Bacterial elimination in canals",
    ],
    benefits: [
      "Virtually painless procedures",
      "Reduced bleeding and swelling",
      "Faster healing and recovery",
      "High precision, minimal healthy tissue damage",
    ],
    faqs: [
      {
        q: "Is laser treatment safe?",
        a: "Yes, laser dentistry is FDA-approved and extremely safe when performed by trained specialists.",
      },
      {
        q: "Does laser treatment hurt?",
        a: "Most laser procedures require little to no anaesthesia and cause minimal discomfort.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?q=80&w=800",
  },
  {
    icon: Crown,
    title: "Prosthetic Dentistry",
    tag: "Prosthetics",
    shortDesc:
      "Custom crowns, bridges and full/partial dentures for restored function.",
    duration: "2–4 Weeks",
    sessions: "2–3 Visits",
    overview:
      "Prosthetic dentistry restores missing or damaged teeth using custom-fabricated restorations. From single crowns to complete dentures, every prosthetic is designed for optimal fit, function, and aesthetics.",
    procedures: [
      "Dental Crowns – Cap for damaged or weak teeth",
      "Fixed Bridges – Replace one or more missing teeth",
      "Complete Dentures – Full arch replacement",
      "Partial Dentures – Removable partial tooth replacement",
      "Implant-Supported Prosthetics – Most stable restoration",
    ],
    benefits: [
      "Restored chewing and speaking ability",
      "Improved facial appearance",
      "Custom-fitted for maximum comfort",
      "Durable, long-lasting materials",
    ],
    faqs: [
      {
        q: "How long do crowns and bridges last?",
        a: "With good care, 10–15 years. Implant-supported options can last longer.",
      },
      {
        q: "Are dentures comfortable?",
        a: "Modern dentures are much more comfortable and natural-looking than older versions.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800",
  },
  {
    icon: Smile,
    title: "Teeth Whitening",
    tag: "Cosmetic",
    shortDesc:
      "Professional in-chair whitening for a radiant, confident bright smile.",
    duration: "60–90 Minutes",
    sessions: "Single visit",
    overview:
      "Professional teeth whitening delivers significantly brighter results compared to over-the-counter products. We use clinically proven whitening agents activated by advanced light technology for safe, dramatic results in one visit.",
    procedures: [
      "Shade Assessment – Baseline shade documentation",
      "Gum Protection – Protective barrier applied",
      "Whitening Gel Application – Professional-grade hydrogen peroxide",
      "Light Activation – LED/laser to enhance whitening",
      "Final Shade Check – Results documented and compared",
    ],
    benefits: [
      "Up to 8 shades brighter in one session",
      "Safe and clinically supervised",
      "Immediate, visible results",
      "Long-lasting with proper maintenance",
    ],
    faqs: [
      {
        q: "How long do results last?",
        a: "Typically 6–12 months, longer with proper diet and maintenance.",
      },
      {
        q: "Is whitening safe for all teeth?",
        a: "We conduct a full assessment first. Whitening is not recommended for crowns or veneers.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=800",
  },
  {
    icon: Baby,
    title: "Child Dental Care",
    tag: "Pediatric",
    shortDesc:
      "Gentle, kid-friendly specialized care for children's dental health needs.",
    duration: "30–45 Minutes",
    sessions: "Every 6 months",
    overview:
      "Pediatric dentistry focuses on the oral health of children from infancy through teenage years. Our clinic is designed to be welcoming and fun, making dental visits a positive experience for children of all ages.",
    procedures: [
      "Routine Check-ups – Growth and development monitoring",
      "Fluoride Treatment – Strengthening enamel and preventing decay",
      "Sealants – Protective coating on back teeth",
      "Space Maintainers – Preserving space for permanent teeth",
      "Early Orthodontic Assessment – Interceptive treatment",
    ],
    benefits: [
      "Early prevention of decay and gum problems",
      "Child-friendly, anxiety-free environment",
      "Foundation for lifelong good oral health",
      "Parental education and dietary guidance",
    ],
    faqs: [
      {
        q: "When should my child first visit the dentist?",
        a: "Ideally within 6 months of the first tooth erupting, or by age 1.",
      },
      {
        q: "How to prepare a child for their first visit?",
        a: "Talk positively about the dentist and avoid using words like 'pain' or 'injection'.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec3?q=80&w=800",
  },
  {
    icon: Globe,
    title: "Full Mouth Reconstruction",
    tag: "Comprehensive",
    shortDesc:
      "Comprehensive, multi-disciplinary restoration of your entire smile.",
    duration: "3–12 Months",
    sessions: "Multiple phases",
    overview:
      "Full mouth reconstruction combines multiple dental treatments to restore all teeth in both arches. It addresses functional problems, aesthetics, and structural integrity simultaneously, creating a complete transformation of your oral health.",
    procedures: [
      "Comprehensive Diagnosis – X-rays, photos, models, bite analysis",
      "Treatment Planning – Phased, multi-specialist approach",
      "Foundation Work – Extractions, bone grafts, implants if needed",
      "Restorative Phase – Crowns, bridges, dentures",
      "Aesthetic Finishing – Veneers, whitening, final polishing",
    ],
    benefits: [
      "Complete restoration of oral health and function",
      "Dramatic aesthetic transformation",
      "Long-term, stable results",
      "Coordinated care from multiple specialists",
    ],
    faqs: [
      {
        q: "Who needs full mouth reconstruction?",
        a: "Patients with extensive decay, missing teeth, severe wear, or trauma affecting multiple teeth.",
      },
      {
        q: "Is it very expensive?",
        a: "Costs vary based on treatments needed. We offer phased payment plans to make it accessible.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800",
  },
];

// ─── Service Card ─────────────────────────────────────────────
function ServiceCard({ service, index, inView, isSelected, onClick }) {
  const [hovered, setHovered] = useState(false);
  const SvcIcon = service.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        ...(inView
          ? {
              animation: `scaleIn 0.5s cubic-bezier(0.22,1,0.36,1) both`,
              animationDelay: `${index * 0.055}s`,
            }
          : { opacity: 0 }),
        background: isSelected
          ? `linear-gradient(135deg, ${C.red} 0%, #c0392b 100%)`
          : hovered
            ? `linear-gradient(135deg, ${C.navyLight} 0%, #090178 100%)`
            : C.navyLight,
        borderRadius: 22,
        padding: "28px 24px",
        border: `1.5px solid ${isSelected ? C.red : hovered ? "transparent" : C.cardBorder}`,
        boxShadow: isSelected
          ? "0 20px 60px rgba(231,76,60,.4)"
          : hovered
            ? "0 20px 60px rgba(9,168,57,0.28)"
            : "0 2px 16px rgba(30,42,56,.07)",
        cursor: "pointer",
        transition:
          "background .35s, box-shadow .35s, transform .25s, border-color .3s",
        transform:
          hovered || isSelected
            ? "translateY(-8px) scale(1.02)"
            : "translateY(0) scale(1)",
        position: "relative",
        overflow: "hidden",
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
          background: "rgba(255,255,255,.08)",
          pointerEvents: "none",
        }}
      />

      {/* Tag */}
      <div
        style={{
          display: "inline-flex",
          fontSize: ".7rem",
          fontWeight: 700,
          letterSpacing: ".5px",
          textTransform: "uppercase",
          color: isSelected ? C.white : C.red,
          background: isSelected ? "rgba(255,255,255,.2)" : C.redBg,
          padding: "4px 12px",
          borderRadius: 50,
          marginBottom: 18,
          transition: "all .3s",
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
          background: isSelected ? "rgba(255,255,255,.2)" : C.redBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
          transition: "background .35s",
        }}
      >
        <SvcIcon
          size={26}
          color={isSelected ? C.white : C.red}
          style={{
            transition: "transform .3s",
            transform: hovered || isSelected ? "scale(1.15)" : "scale(1)",
          }}
        />
      </div>

      <h3
        style={{
          fontFamily: F.playfair,
          fontSize: "1.08rem",
          fontWeight: 700,
          color: C.white,
          marginBottom: 10,
          lineHeight: 1.3,
        }}
      >
        {service.title}
      </h3>

      <p
        style={{
          color: "rgba(255,255,255,.65)",
          fontSize: ".875rem",
          lineHeight: 1.7,
        }}
      >
        {service.shortDesc}
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          marginTop: 18,
          color: isSelected ? C.white : C.lightGray,
          fontSize: ".82rem",
          fontWeight: 600,
        }}
      >
        {isSelected ? "Details Below ↓" : "View Details"}
        <ChevronDown
          size={14}
          style={{
            transform: isSelected ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform .3s",
          }}
        />
      </div>
    </div>
  );
}

// ─── Service Detail Panel ─────────────────────────────────────
function ServiceDetailPanel({ service, onClose }) {
  const SvcIcon = service.icon;

  return (
    <div
      id="service-detail"
      style={{
        background: C.white,
        borderRadius: 28,
        border: `1.5px solid ${C.cardBorder}`,
        boxShadow: "0 24px 80px rgba(30,42,56,.12)",
        overflow: "hidden",
        animation: "fadeUp 0.45s ease both",
        marginTop: 40,
      }}
    >
      {/* ── Top Banner ── */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.red} 0%, #2d3f52 100%)`,
          padding: "40px 48px",
          display: "flex",
          alignItems: "center",
          gap: 28,
          flexWrap: "wrap",
          position: "relative",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgba(255,255,255,.1)",
            border: "1px solid rgba(255,255,255,.2)",
            color: C.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "background .2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(231,76,60,.5)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(255,255,255,.1)")
          }
        >
          <X size={16} />
        </button>

        {/* Icon */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 22,
            background: "rgb(13, 0, 255)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <SvcIcon size={38} color={C.red} />
        </div>

        {/* Title area */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "inline-block",
              background: C.red,
              color: C.white,
              fontSize: ".75rem",
              fontWeight: 700,
              padding: "4px 14px",
              borderRadius: 50,
              marginBottom: 10,
            }}
          >
            {service.tag}
          </div>
          <h2
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(1.5rem,2.5vw,2.1rem)",
              fontWeight: 800,
              color: C.white,
              marginBottom: 8,
            }}
          >
            {service.title}
          </h2>
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: ".95rem" }}>
            {service.shortDesc}
          </p>
        </div>

        {/* Quick meta */}
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {[
            [Clock, "Duration", service.duration],
            [Star, "Sessions", service.sessions],
          ].map(([MetaIcon, label, val]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <MetaIcon size={18} color={C.red} style={{ marginBottom: 6 }} />
              <div
                style={{
                  fontSize: ".72rem",
                  color: "rgba(255,255,255,.4)",
                  marginBottom: 2,
                }}
              >
                {label}
              </div>
              <div
                style={{ fontSize: ".9rem", fontWeight: 700, color: C.white }}
              >
                {val}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Body ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 2fr",
        }}
      >
        {/* LEFT */}
        <div
          style={{
            padding: "36px 40px",
            borderRight: `1px solid ${C.cardBorder}`,
          }}
        >
          {/* Overview */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <Layers size={18} color={C.red} />
              <h4
                style={{
                  fontFamily: F.playfair,
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: C.red,
                }}
              >
                Overview
              </h4>
            </div>
            <p style={{ color: C.gray, lineHeight: 1.85, fontSize: ".92rem" }}>
              {service.overview}
            </p>
          </div>

          {/* Benefits */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <Star size={18} color={C.red} fill={C.red} />
              <h4
                style={{
                  fontFamily: F.playfair,
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: C.red,
                }}
              >
                Key Benefits
              </h4>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr",
                gap: 10,
              }}
            >
              {service.benefits.map((b, i) => (
                <div
                  key={i}
                  style={{
                    background: C.cardBg,
                    border: `1px solid ${C.cardBorder}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                  }}
                >
                  <CheckCircle2
                    size={14}
                    color={C.red}
                    style={{ marginTop: 2, flexShrink: 0 }}
                  />
                  <span
                    style={{
                      color: C.navyLight,
                      fontSize: ".90rem",
                      fontWeight: 500,
                      lineHeight: 1.5,
                    }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ padding: "36px 40px" }}>
          {/* Procedures */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <Activity size={18} color={C.red} />
              <h4
                style={{
                  fontFamily: F.playfair,
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: C.red,
                }}
              >
                Procedures Included
              </h4>
            </div>
            {service.procedures.map((proc, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <CheckCircle2
                  size={16}
                  color={C.red}
                  style={{ marginTop: 2, flexShrink: 0 }}
                />
                <span
                  style={{ color: C.gray, fontSize: ".88rem", lineHeight: 1.6 }}
                >
                  {proc}
                </span>
              </div>
            ))}
          </div>{" "}
          <br />
          {/* FAQs */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <AlertCircle size={18} color={C.red} />
              <h4
                style={{
                  fontFamily: F.playfair,
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: C.red,
                }}
              >
                FAQs
              </h4>
            </div>
            {service.faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: C.cardBg,
                  borderRadius: 14,
                  border: `1px solid ${C.cardBorder}`,
                  padding: "16px 18px",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    fontSize: ".88rem",
                    fontWeight: 700,
                    color: C.navyLight,
                    marginBottom: 6,
                  }}
                >
                  Q: {faq.q}
                </div>
                <div
                  style={{
                    fontSize: ".85rem",
                    color: C.gray,
                    lineHeight: 1.65,
                  }}
                >
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
          {/* Book CTA */}
          <a
            href={`https://wa.me/919555140253?text=${encodeURIComponent(`Hello, I would like to book an appointment for ${service.title} at Shanti Dental.`)}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              background: "#25D366",
              color: C.white,
              padding: "14px 0",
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
            Book Appointment for {service.title}
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Main Service Page ────────────────────────────────────────
const Service = () => {
  const [cardsRef, cardsVisible] = useInView(0.05);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleCardClick = (i) => {
    if (selectedIndex === i) {
      setSelectedIndex(null);
    } else {
      setSelectedIndex(i);
      setTimeout(() => {
        document.getElementById("service-detail")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  };

  return (
    <div style={{ fontFamily: F.dm, overflowX: "hidden", background: C.bg }}>
      {/* ══════════ HERO ══════════ */}
      <div
        style={{
          position: "relative",
          height: "52vh",
          minHeight: 550,
          overflow: "hidden",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1600"
          alt="Our Services"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 40%",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(15,23,42,.6) 0%, rgba(15,23,42,.78) 100%)",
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
              background: "rgba(231,76,60,.2)",
              color: "#f87171",
              fontSize: ".83rem",
              fontWeight: 600,
              padding: "7px 18px",
              borderRadius: 50,
              marginBottom: 20,
              animation: "fadeUp 0.6s ease both",
            }}
          >
            <Sparkles size={14} /> Comprehensive Dental Care
          </div>
          <h1
            style={{
              fontFamily: F.playfair,
              fontSize: "clamp(2.2rem,5vw,3.6rem)",
              fontWeight: 800,
              color: C.white,
              lineHeight: 1.18,
              marginBottom: 16,
              animation: "fadeUp 0.6s ease 0.1s both",
            }}
          >
            Our Services
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,.65)",
              fontSize: "1.05rem",
              maxWidth: 520,
              lineHeight: 1.75,
              animation: "fadeUp 0.6s ease 0.2s both",
            }}
          >
            Click on any service card below to explore full details, procedures,
            and benefits.
          </p>
        </div>
      </div>

      {/* ══════════ SERVICE CARDS + DETAIL ══════════ */}
      <section
        style={{
          background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C)",
          padding: "80px 48px 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blobs */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, #E74C3C 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #070092ac 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          ref={cardsRef}
          style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}
        >
          {/* Section label */}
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
                fontSize: "clamp(1.6rem,2.5vw,2.2rem)",
                fontWeight: 800,
                color: C.white,
                marginBottom: 10,
              }}
            >
              {selectedIndex !== null
                ? `Showing details for: ${servicesData[selectedIndex].title}`
                : "Select a Service to View Details"}
            </h2>
            <div
              style={{
                width: 72,
                height: 4,
                background: C.red,
                borderRadius: 2,
                margin: "0 auto",
              }}
            />
          </div>

          {/* Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
              gap: 24,
            }}
          >
            {servicesData.map((svc, i) => (
              <ServiceCard
                key={i}
                service={svc}
                index={i}
                inView={cardsVisible}
                isSelected={selectedIndex === i}
                onClick={() => handleCardClick(i)}
              />
            ))}
          </div>

          {/* Detail Panel */}
          {selectedIndex !== null && (
            <ServiceDetailPanel
              service={servicesData[selectedIndex]}
              onClose={() => setSelectedIndex(null)}
            />
          )}
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default Service;
