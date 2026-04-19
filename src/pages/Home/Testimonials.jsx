import { Star, ExternalLink } from "lucide-react";
import { C, F } from "./constants";
import { anim, useInView } from "./Utils";

// ─── Real Google Reviews (from GBP) ──────────────────────────
const googleReviews = [
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Great place to get your smile back. Doctors care about patients' requirements. My whole family got the best treatment from Shanti Dental. Would like to refer others too.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Excellent orthodontic treatment at a reasonable price. Every treatment plan is discussed before the treatment starts. Very transparent and professional.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Polite and friendly behaviour of staff, best doctor and fully satisfactory experience with reasonable rates. This makes this clinic the best in the area.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "I had maligned teeth which were corrected here very beautifully. I am extremely happy with the results. Highly recommend Dr. Pranay Kumar.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "I got an excellent smile after completion of my orthodontic treatment. The entire team was supportive throughout the journey. Thank you!",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "I got genuine orthodontic treatment here. All treatment planning is transparent. First time I felt completely satisfied with a dental clinic.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "My elder daughter had maligned teeth. Got orthodontic treatment here at an affordable price. Now she is perfectly alright. Very grateful.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Nice clinic for dental treatment and charges are very genuine. Doctor counselled me so nicely that I got new hope for my orthodontic treatment.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Good dental treatment at a reasonable price. Best one stop solution to any dental problem in Patna. Staff is very cooperative and caring.",
    rating: 5,
  },
  {
    name: "Verified Patient",
    role: "Google Review ⭐",
    initial: "V",
    content:
      "Excellent surgical and orthodontic treatment done here. Very experienced doctors and hygienic environment. Fully satisfied with the results.",
    rating: 5,
  },
];

// duplicate for seamless CSS loop
const loopData = [...googleReviews, ...googleReviews];

const GBP_LINK = "https://share.google/IMeCzWFDbh4DejrVt";

export default function Testimonials() {
  const [reviewRef, reviewVisible] = useInView(0.1);

  return (
    <section
      id="testimonials"
      ref={reviewRef}
      style={{
        background: "linear-gradient(to bottom, #1E2A38 30%, #E74C3C)",
        padding: "80px 0 100px",
        overflow: "hidden",
      }}
    >
      {/* ── Heading ── */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 56,
          padding: "0 48px",
          ...(reviewVisible ? anim("fadeUp", 0) : { opacity: 0 }),
        }}
      >
        {/* Google Rating Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(255,255,255,.08)",
            border: "1px solid rgba(255,255,255,.15)",
            backdropFilter: "blur(8px)",
            padding: "10px 20px",
            borderRadius: 50,
            marginBottom: 24,
          }}
        >
          {/* Google "G" logo */}
          <svg width="20" height="20" viewBox="0 0 24 24">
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
          <div style={{ display: "flex", gap: 2 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={14} color="#facc15" fill="#facc15" />
            ))}
          </div>
          <span style={{ color: C.white, fontSize: ".85rem", fontWeight: 700 }}>
            4.9
          </span>
          <span style={{ color: "rgba(255,255,255,.5)", fontSize: ".8rem" }}>
            on Google
          </span>
        </div>

        <h2
          style={{
            fontFamily: F.playfair,
            fontSize: "clamp(2rem,3.5vw,3rem)",
            fontWeight: 800,
            color: C.white,
            marginBottom: 14,
          }}
        >
          Trusted by <span style={{ color: C.red }}>Patients</span>
        </h2>

        <div
          style={{
            width: 72,
            height: 4,
            background: C.red,
            borderRadius: 2,
            margin: "0 auto 16px",
          }}
        />
        <p
          style={{
            color: "rgba(255,255,255,.55)",
            fontSize: "1rem",
            marginBottom: 28,
          }}
        >
          Real reviews from our Google Business Profile
        </p>

        {/* View all on Google button */}
        <a
          href={GBP_LINK}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(255,255,255,.08)",
            border: "1.5px solid rgba(255,255,255,.2)",
            color: C.white,
            padding: "10px 22px",
            borderRadius: 50,
            fontSize: ".85rem",
            fontWeight: 600,
            textDecoration: "none",
            transition: "background .2s, border-color .2s",
            backdropFilter: "blur(8px)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,.15)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,.08)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
          }}
        >
          <ExternalLink size={14} />
          View All Reviews on Google
        </a>
      </div>

      {/* ── Infinite CSS scroll strip ── */}
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: 24,
            width: "max-content",
            animation: "scrollLeft 40s linear infinite",
          }}
        >
          {loopData.map((t, i) => (
            <div
              key={i}
              style={{
                minWidth: 320,
                maxWidth: 320,
                background: "rgba(255,255,255,.05)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,.1)",
                borderRadius: 20,
                padding: "24px",
              }}
            >
              {/* Google logo + quote */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    fontSize: "2.5rem",
                    lineHeight: 1,
                    color: C.red,
                    opacity: 0.5,
                    fontFamily: "Georgia, serif",
                  }}
                >
                  "
                </div>
                {/* Google G */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  style={{ opacity: 0.6 }}
                >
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
              </div>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: ".88rem",
                  lineHeight: 1.75,
                  marginBottom: 16,
                  minHeight: 80,
                }}
              >
                {t.content}
              </p>

              {/* Stars */}
              <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} color="#facc15" fill="#facc15" />
                ))}
              </div>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.red}, #c0392b)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontWeight: 700,
                    fontSize: ".95rem",
                    color: C.white,
                    border: "2px solid rgba(231,76,60,.5)",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: ".88rem",
                      fontWeight: 700,
                      color: C.white,
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: ".75rem",
                      color: "rgba(255,255,255,.45)",
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Leave a Review CTA ── */}
      <div
        style={{
          textAlign: "center",
          marginTop: 56,
          padding: "0 48px",
          ...(reviewVisible ? anim("fadeUp", 0.3) : { opacity: 0 }),
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,.45)",
            fontSize: ".88rem",
            marginBottom: 16,
          }}
        >
          Happy with our service? Share your experience!
        </p>
        <a
          href={GBP_LINK}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: C.white,
            color: C.navyLight,
            padding: "12px 28px",
            borderRadius: 50,
            fontSize: ".9rem",
            fontWeight: 700,
            textDecoration: "none",
            boxShadow: "0 4px 16px rgba(0,0,0,.2)",
            transition: "transform .2s, box-shadow .2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "";
            e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,.2)";
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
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
          Write a Review on Google
        </a>
      </div>
    </section>
  );
}
