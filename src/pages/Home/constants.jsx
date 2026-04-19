// ─── Design Tokens ───────────────────────────────────────────
export const C = {
  red: "#E74C3C",
  redBg: "#fdecea",
  navy: "#fff",
  navyLight: "#20244f",
  gray: "#a09e9e",
  lightGray: "#9ca3af",
  bg: "#f5f6f8",
  white: "#ffffff",
  border: "#eaecef",
  cardBg: "#f9fafb",
  cardBorder: "#f0f2f1",
};

export const F = {
  playfair: "'Playfair Display', serif",
  dm: "'DM Sans', sans-serif",
};

// ─── WhatsApp Message ─────────────────────────────────────────
export const waMessage = encodeURIComponent(
  "Hello, I would like to book an appointment at Shanti Multispeciality Dental Centre.",
);

// ─── Hero Stats ───────────────────────────────────────────────
export const heroStats = [
  { value: "10,000+", label: "Happy Patients", accent: false },
  { value: "14+",     label: "Years Experience", accent: true  },
  { value: "98%",     label: "Success Rate",    accent: false },
];

// ─── About Stats ─────────────────────────────────────────────
export const aboutStats = [
  { icon: "👥", label: "Happy Patients",  value: "10,000+" },
  { icon: "🏆", label: "Years Experience", value: "14+"    },
  { icon: "🎯", label: "Success Rate",    value: "98%"     },
  { icon: "📈", label: "Treatments Done", value: "25,000+" },
];

// ─── Services ─────────────────────────────────────────────────
import {
  Activity, Sparkles, Heart, Scissors, ShieldCheck,
  Stethoscope, Wrench, Zap, Crown, Smile, Baby, Globe,
} from "lucide-react";

export const services = [
  { icon: Activity,    title: "Orthodontic Treatment",    description: "Correct misaligned teeth and jaws with modern braces and clear aligners.",              tag: "Braces"        },
  { icon: Sparkles,    title: "Cosmetic Dentistry",       description: "Enhance your smile with aesthetic dental veneers, bonding & smile makeovers.",           tag: "Aesthetic"     },
  { icon: Heart,       title: "Root Canal Treatment",     description: "Painless, single-sitting root canal therapy to save your natural teeth.",                tag: "Endodontics"   },
  { icon: Scissors,    title: "Wisdom Tooth Extraction",  description: "Safe and comfortable wisdom tooth removal with minimal downtime.",                        tag: "Oral Surgery"  },
  { icon: ShieldCheck, title: "Dental Implants",          description: "Permanent, natural-looking tooth replacement with titanium implants.",                    tag: "Implantology"  },
  { icon: Stethoscope, title: "Cleft Lip & Palate",       description: "Specialized surgical correction for cleft lip and palate conditions.",                    tag: "Maxillofacial" },
  { icon: Wrench,      title: "Jaw Fracture Treatment",   description: "Expert care for maxillofacial trauma, jaw fractures and injuries.",                       tag: "Trauma Care"   },
  { icon: Zap,         title: "Laser Dentistry",          description: "Advanced laser technology for precise, painless gum and dental treatments.",              tag: "Laser"         },
  { icon: Crown,       title: "Prosthetic Dentistry",     description: "Custom crowns, bridges and full/partial dentures for restored function.",                 tag: "Prosthetics"   },
  { icon: Smile,       title: "Teeth Whitening",          description: "Professional in-chair whitening for a radiant, confident bright smile.",                  tag: "Cosmetic"      },
  { icon: Baby,        title: "Child Dental Care",        description: "Gentle, kid-friendly specialized care for children's dental health needs.",               tag: "Pediatric"     },
  { icon: Globe,       title: "Full Mouth Reconstruction", description: "Comprehensive, multi-disciplinary restoration of your entire smile.",                    tag: "Comprehensive" },
];

// ─── Doctors ─────────────────────────────────────────────────
export const doctors = [
  {
    name: "Dr. Pranay Kumar",
    qualification: "BDS, MDS (Orthodontics)",
    specialty: "Orthodontist",
    description: "Expert in teeth alignment and orthodontic treatments with over 10 years of experience.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
  {
    name: "Dr. (Mrs.) Surabhi Narayan",
    qualification: "BDS",
    specialty: "General Dentist",
    description: "Specialized in comprehensive dental care and preventive treatments.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
  {
    name: "Dr. Praveen Kumar",
    qualification: "BDS, MDS (Oral & Maxillofacial Surgeon)",
    specialty: "Oral Surgeon",
    description: "Specialist in complex oral surgeries, dental implants, and maxillofacial treatments.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  },
];

// ─── Commitment Features ──────────────────────────────────────
export const features = [
  "State-of-the-art dental technology",
  "Highly experienced specialists",
  "Painless treatment procedures",
  "Affordable pricing plans",
  "Personalized care approach",
  "Emergency dental services",
];

// ─── Testimonials ─────────────────────────────────────────────
export const testimonials = [
  { name: "Rajesh Kumar",  role: "Business Owner",       image: "https://randomuser.me/api/portraits/men/32.jpg",   content: "Excellent service! Completely painless treatment.",       rating: 5 },
  { name: "Priya Sharma",  role: "Teacher",              image: "https://randomuser.me/api/portraits/women/44.jpg", content: "Amazing results and very professional staff.",            rating: 5 },
  { name: "Amit Singh",    role: "Engineer",             image: "https://randomuser.me/api/portraits/men/17.jpg",   content: "Smooth and painless implant process.",                    rating: 5 },
  { name: "Sneha Verma",   role: "Marketing Professional", image: "https://randomuser.me/api/portraits/women/11.jpg", content: "Comfortable treatment and affordable.",                rating: 5 },
  { name: "Vikram Patel",  role: "Doctor",               image: "https://randomuser.me/api/portraits/men/55.jpg",   content: "Best dental clinic in the city. Highly recommended!",    rating: 5 },
  { name: "Aarti Mishra",  role: "Homemaker",            image: "https://randomuser.me/api/portraits/women/68.jpg", content: "My kids love it here. Very gentle and caring staff.",    rating: 5 },
];

// export const GOOGLE_API_KEY = "YOUR_API_KEY";
// export const PLACE_ID = "YOUR_PLACE_ID";

// ─── Contact Info ─────────────────────────────────────────────
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Danapur Khagaul Road, Vijay Singh Yadav Path",
    content2: "Opposite Radiant School, Patna - 801105",
  },
  { icon: Phone, title: "Phone", content: "9555140253", link: "tel:9555140253" },
  { icon: Mail,  title: "Email", content: "drpranaykumar2015@gmail.com", link: "mailto:drpranaykumar2015@gmail.com" },
  {
    icon: Clock,
    title: "Clinic Timing",
    content: "Morning: 10:00 AM – 1:00 PM",
    content2: "Evening: 5:00 PM – 8:00 PM",
  },
];