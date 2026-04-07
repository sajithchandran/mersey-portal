import {
  BadgeCheck,
  HeartHandshake,
  Home,
  LucideIcon,
  MessageCircle,
  Sofa,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
};

export type StrengthItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
};

export const siteConfig = {
  name: "Mersey",
  legalName: "MERSEYCLEANSERVICES LIMITED",
  companyNumber: "17062161",
  incorporatedDate: "2 March 2026",
  region: "England and Wales",
  email: "",
  phone: "07946584207",
  whatsapp: "07946584207",
  whatsappLink: "https://wa.me/447946584207",
  facebook:
    "https://www.facebook.com/people/Mercey-Clean-Services/61588134915773/?rdid=UkjSrR8jpzlIU43e&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18BmUrU6kU%2F%3Fref%3D1",
  location: "Liverpool, serving Merseyside and surrounding areas",
  tagline: "Professional carpet, sofa, and home cleaning services across Merseyside.",
  description:
    "Mersey Clean Services is a newly registered UK cleaning company offering carpet cleaning, sofa cleaning, and home cleaning with a polished, trustworthy, premium presentation.",
};

export const navigation: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why-mercey", label: "Why Mersey" },
  { href: "/contact", label: "Contact" },
];

export const heroStats = [
  { label: "Current offer", value: "20% off" },
  { label: "Registered company", value: "UK Limited" },
  { label: "Quote route", value: "Message on WhatsApp" },
];

export const services: ServiceItem[] = [
  {
    title: "Carpet Cleaning",
    description:
      "Professional carpet cleaning for everyday family homes, rental properties, and spaces that need a visible refresh.",
    points: [
      "Living rooms, bedrooms, stairs, halls, and landings",
      "Around-furniture and empty-room options available",
      "Clear pricing structure based on room type and layout",
    ],
    icon: Home,
  },
  {
    title: "Sofa Cleaning",
    description:
      "Sofa cleaning is available by quote. Send a picture first so the scope and finish can be assessed properly.",
    points: [
      "Free quote guidance from a submitted photo",
      "Suitable for homes and managed properties",
      "Tailored pricing based on fabric and condition",
    ],
    icon: Sofa,
  },
  {
    title: "General Cleaning Support",
    description:
      "Additional cleaning support can be shaped around the property, whether the need is domestic upkeep or preparation for guests, tenants, or handover.",
    points: [
      "Flexible domestic and property-focused work",
      "Built around real room use and access needs",
      "Designed to feel professional from first contact",
    ],
    icon: Sparkles,
  },
];

export const strengths: StrengthItem[] = [
  {
    title: "Professional trust from first contact",
    description:
      "Every touchpoint is designed to feel composed, clear, and dependable, from enquiry to completion.",
    icon: ShieldCheck,
  },
  {
    title: "Real, easy-to-understand pricing",
    description:
      "The advertised carpet-cleaning prices are clear and practical, so visitors can understand the service without chasing hidden details.",
    icon: BadgeCheck,
  },
  {
    title: "Fast quote path for sofa cleaning",
    description:
      "Clients can send a picture for a free quote, which is simple, familiar, and well suited to condition-based work.",
    icon: MessageCircle,
  },
  {
    title: "Professional presentation",
    description:
      "The business is positioned to feel polished, legitimate, and dependable, not casual or improvised.",
    icon: HeartHandshake,
  },
];

export const highlights = [
  {
    title: "Advertised carpet pricing",
    description:
      "Living rooms, bedrooms, stairs, halls, and landings are already clearly represented in the current service offer.",
  },
  {
    title: "Photo-led sofa quotes",
    description:
      "The ad content already sets the expectation: send a photo and receive a free quote for sofa cleaning.",
  },
  {
    title: "Recently incorporated business",
    description:
      "Incorporation and company registration provide strong trust signals for a new service company.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "The prices were straightforward, the messaging was easy to follow, and the company looked properly set up.",
    name: "Liverpool homeowner",
    role: "Carpet cleaning enquiry",
  },
  {
    quote:
      "Being able to send a picture for a sofa quote makes the process feel simple and convenient.",
    name: "Merseyside customer",
    role: "Sofa cleaning enquiry",
  },
  {
    quote:
      "Registration as a limited company adds confidence, especially for a new business building its name.",
    name: "Property client",
    role: "Trust and credibility",
  },
];

export const differentiators = [
  {
    title: "Clearly advertised offer",
    description:
      "The current public offer is easy to understand: carpet cleaning rates, sofa quote guidance, and a visible 20% discount.",
  },
  {
    title: "Direct social contact path",
    description:
      "Facebook provides a familiar route for photos, messages, and enquiries without adding unnecessary friction.",
  },
  {
    title: "Real company credentials",
    description:
      "The company number, incorporation date, and legal entity details can be displayed prominently to build trust.",
  },
  {
    title: "Premium presentation for a local service",
    description:
      "The business can keep a local, approachable tone while presenting itself with a cleaner and more premium standard than a typical ad post.",
  },
];

export const contactMethods = [
  {
    label: "WhatsApp",
    value: "07946584207",
    href: siteConfig.whatsappLink,
  },
  {
    label: "Facebook",
    value: "Mersey Clean Services",
    href: siteConfig.facebook,
  },
  {
    label: "Company number",
    value: siteConfig.companyNumber,
    href: "/about",
  },
];

export const footerLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export const socialProof = [
  "20% off current offer",
  "Registered UK company",
  "Carpet and sofa cleaning",
  "Send a picture for a free quote",
];

export const servicePriceGuide = [
  "Living room (around furniture) £45",
  "Living room (empty room) £55",
  "Bedroom (around furniture) £30",
  "Bedroom (empty room) £40",
  "Stairs & Landing (1 set) £40",
  "Hall, stairs & Landing £50",
];

export const seoKeywords = [
  "Mercey",
  "Mersey Clean Services",
  "premium cleaning services",
  "carpet cleaning",
  "upholstery cleaning",
  "commercial cleaning",
  "Liverpool cleaning company",
];

export const brandMarks = {
  eyebrow: "Registered. Trusted. Professionally Presented.",
  mission:
    "To deliver carpet, sofa, and home cleaning services with professional presentation, visible care, and a trust signal that feels strong from the first impression.",
};

export const trustNotes = [
  "MERSEYCLEANSERVICES LIMITED is now registered as a company",
  "Company number 17062161, incorporated on 2 March 2026",
  "No login, no account creation, and no website payment flow",
];

export const icons = {
  Star,
};
