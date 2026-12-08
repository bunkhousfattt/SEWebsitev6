import { useEffect, useState } from "react"

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`
const emailHref = "mailto:info@scholasticexpeditions.org"

export type ActivePage = "home" | "about" | "youth" | "adult" | "contact"

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      aria-label="Scholastic Expeditions home"
      className={`site-brand ${footer ? "site-brand-footer" : ""}`}
      href="#home"
    >
      <span className="site-brand-mark">
        <img alt="" src={asset("89cbf.png")} />
      </span>
      <span className="site-brand-wordmark">
        <strong>Scholastic</strong>
        <small>Expeditions</small>
      </span>
    </a>
  )
}

export function SiteHeader({ active }: { active: ActivePage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [active])

  const navLinks = [
    { label: "About", href: "#about-page", page: "about" },
    { label: "Youth Trips", href: "#youth-trips", page: "youth" },
    { label: "Adult Trips", href: "#adult-trips", page: "adult" },
  ] as const

  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <Brand />
        <nav aria-label="Main navigation" className="site-nav">
          {navLinks.map((link) => (
            <a
              aria-current={active === link.page ? "page" : undefined}
              className={active === link.page ? "active" : undefined}
              href={link.href}
              key={link.page}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          aria-current={active === "contact" ? "page" : undefined}
          className={`site-contact-button ${active === "contact" ? "active" : ""}`}
          href="#contact-page"
        >
          Contact Us
        </a>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`site-menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav
        aria-label="Mobile navigation"
        className={`site-mobile-menu ${menuOpen ? "open" : ""}`}
        id="mobile-navigation"
      >
        <a
          aria-current={active === "home" ? "page" : undefined}
          className={active === "home" ? "active" : undefined}
          href="#home"
          onClick={closeMenu}
        >
          Home
        </a>
        {navLinks.map((link) => (
          <a
            aria-current={active === link.page ? "page" : undefined}
            className={active === link.page ? "active" : undefined}
            href={link.href}
            key={link.page}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <a
          aria-current={active === "contact" ? "page" : undefined}
          className="site-mobile-cta"
          href="#contact-page"
          onClick={closeMenu}
        >
          Contact Us
        </a>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer-grid">
          <div className="site-footer-about">
            <Brand footer />
            <p>
              Exceptional learning opportunities built around active learning,
              local knowledge, and meaningful travel.
            </p>
          </div>
          <div className="site-footer-column">
            <h3>Explore</h3>
            <a href="#youth-trips">Explore Youth Programs</a>
            <a href="#adult-trips">Explore Adult Programs</a>
            <a href="#about-page">About Us</a>
            <a href="#contact-page">Contact Info</a>
          </div>
          <div className="site-footer-column">
            <h3>Contact Info</h3>
            <address>
              Scholastic Expeditions
              <br />
              5610 Scotts Valley Drive, Suite 313
              <br />
              Scotts Valley, CA 95066
              <br />
              <a href="tel:+18314401041">Phone: (831) 440-1041</a>
              <br />
              <a href={emailHref}>info@scholasticexpeditions.org</a>
            </address>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>
            Copyright © 2026 Scholastic Expeditions. All rights reserved.
          </span>
          <span>Beyond the Classroom</span>
        </div>
      </div>
    </footer>
  )
}
