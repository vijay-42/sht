// Single source of truth for contact details and navigation.
// Edit here and every page updates.

export const site = {
  name: "SHT Health Care Services",
  shortName: "SHT Health Care",
  nameArabic: "خدمات الرعاية الصحية",
  url: "https://shthealthcareservices.co.in",
  tagline: "Your Health, Our Priority.",
  description:
    "Your trusted partner for medical treatment in India. We help international patients find the right hospital and doctors, with accommodation, airport transfers, Arabic translation and personal assistance in Bangalore.",
  phone: "+91 99003 98501",
  phoneHref: "tel:+919900398501",
  whatsapp: "+91 96861 72777",
  whatsappNumber: "919686172777",
  email: "support@shthealthcareservices.co.in",
  emailAlt: "info@shthealthcareservices.co.in",
  location: "Bangalore, Karnataka, India",
  serving: "Welcoming patients from Saudi Arabia, Oman, UAE, Kuwait, Qatar and Bahrain",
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

export function whatsappLink(message = "Hello SHT Health Care, I would like to know more about treatment in India.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Medical Specialties", href: "/specialties" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact Us", href: "/contact" },
];
