// Single source of truth for contact details and navigation.
// Edit here and every page updates.

export const site = {
  name: "SHT Healthcare Services",
  shortName: "SHT Healthcare",
  nameArabic: "خدمات الرعاية الصحية",
  url: "https://shthealthcareservices.co.in",
  tagline: "Premium coordination for your healthcare journey in India.",
  description:
    "SHT Healthcare Services helps international patients from the GCC, Africa and beyond access leading hospitals and specialist doctors in India — with visa help, airport pickup, hotel stays, interpreters and 24/7 support.",
  phone: "+91 99003 98501",
  phoneHref: "tel:+919900398501",
  whatsappNumber: "919900398501",
  email: "support@shthealthcareservices.co.in",
  emailAlt: "info@shthealthcareservices.co.in",
  location: "Bengaluru, Karnataka, India",
  serving: "Serving patients from the GCC, Africa and beyond",
  hours: "24/7 patient support",
  year: 2026,
  // Add real profile URLs when available — empty ones are hidden.
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    linkedin: "",
  },
} as const;

export function whatsappLink(message = "Hello SHT Healthcare, I would like to know more about treatment in India.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Specialties", href: "/specialties" },
  { label: "Treatments", href: "/treatments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
