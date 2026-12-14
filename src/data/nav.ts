import { NavLink, SocialLink } from "@/types";
import { siteConfig } from "@/lib/site";

// Main navigation — kept short so the "Book a call" button stays the focus.
export const navLinks: NavLink[] = [
  { label: "Work", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Footer navigation — the full site map.
export const footerLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Experience", href: "/experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/shahnawazali", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/md-shahnawaz-ali-0444b1117", icon: "linkedin" },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
];
