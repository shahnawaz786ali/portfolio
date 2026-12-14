"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/nav";
import { siteConfig } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { CTAButton } from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

const bookingExternal = siteConfig.bookingUrl.startsWith("http");

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: Escape closes it and the page behind can't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4">
      <a
        href="#main"
        className="pointer-events-auto sr-only rounded-full bg-accent px-4 py-2 text-small font-medium text-accent-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div
        className={cn(
          "glass pointer-events-auto flex h-16 w-full max-w-content items-center justify-between rounded-full pl-5 pr-2.5 transition-shadow duration-200",
          scrolled && "shadow-card"
        )}
      >
        <Link
          href="/"
          onClick={close}
          className="shrink-0 text-small font-semibold tracking-tight"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2.5 text-small font-medium transition-colors duration-150",
                  active ? "text-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-accent-soft"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <CTAButton
            href={siteConfig.bookingUrl}
            external={bookingExternal}
            size="md"
            icon={false}
            className="hidden md:inline-flex"
          >
            Book a call
          </CTAButton>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full border border-border bg-surface transition-colors duration-150 hover:bg-surface-hover md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="pointer-events-auto fixed inset-0 -z-10 bg-background/60 backdrop-blur-sm md:hidden"
              aria-hidden
            />
            <motion.nav
              key="menu"
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass pointer-events-auto absolute inset-x-4 top-[5.25rem] flex flex-col rounded-card p-2 shadow-lg md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-control px-4 text-body font-medium text-foreground transition-colors duration-150 hover:bg-surface-hover aria-[current=page]:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border p-2 pt-4">
                <CTAButton
                  href={siteConfig.bookingUrl}
                  external={bookingExternal}
                  size="lg"
                  className="w-full"
                >
                  Book a free call
                </CTAButton>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
