import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Menu,
  X,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { WhatsAppIcon } from "./whatsapp-icon";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/images/logo-wma.png";
import { navigation, services, whatsappUrl } from "@/lib/wma-data";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({
  label,
  children,
  light = false,
}: {
  label: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "on-dark" : ""}`}>
      <span className="eyebrow">
        <span className="tiny-square" />
        {label}
      </span>
      <h2>{children}</h2>
    </div>
  );
}
export function CTASection() {
  return (
    <section className="cta-section">
      <div className="site-container">
        <Reveal>
          <span className="eyebrow">ET SI ON FAISAIT ÉQUIPE ?</span>
          <div className="cta-row">
            <h2>
              Votre prochain chapitre
              <br />
              commence <span>ici.</span>
            </h2>
            <Button asChild variant="inverse">
              <Link to="/contact">
                Parlons de votre projet <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function SiteShell({
  children,
  darkHeader = false,
}: {
  children: ReactNode;
  darkHeader?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();
  const wa = whatsappUrl(
    "Bonjour WMA, je souhaite échanger avec vous au sujet de mon projet.",
  );
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 64);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div className="website">
      <a href="#main-content" className="skip-link">
        Aller au contenu
      </a>
      <header
        className={`navbar ${darkHeader && !scrolled && !open ? "navbar-dark" : "navbar-light"} ${scrolled ? "navbar-scrolled" : ""}`}
      >
        <div className="site-container nav-inner">
          <Link
            to="/"
            className="logo-link"
            aria-label="Web Master Agency — Accueil"
          >
            <img src={logo} alt="Web Master Agency" className="site-logo" />
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  isActive ? "nav-link nav-active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <Button
              asChild
              variant={darkHeader && !scrolled ? "inverse" : "agency"}
              className="nav-quote"
            >
              <Link to="/contact">
                Demander un devis <ArrowUpRight />
              </Link>
            </Button>
            <Button
              variant="tool"
              className="menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navigation mobile"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <div className="site-container">
              {navigation.map((item, i) => (
                <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
                  <span>0{i + 1}</span>
                  {item.label}
                  <ArrowUpRight />
                </Link>
              ))}
              <Button asChild variant="agency">
                <Link to="/contact">
                  Demander un devis <ArrowUpRight />
                </Link>
              </Button>
              <p>PARIS · DAKAR</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.main
        id="main-content"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>
      <footer className="footer">
        <div className="site-container">
          <div className="footer-invitation">
            <div>
              <span className="eyebrow">RESTONS EN CONTACT</span>
              <h2>
                Et maintenant,
                <br />
                faisons équipe.
              </h2>
            </div>
            <Button asChild variant="inverse">
              <Link to="/contact">
                Parlons de votre projet <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" aria-label="Web Master Agency — Accueil">
                <img src={logo} alt="Web Master Agency" className="site-logo" />
              </Link>
              <p>
                Des idées, des stratégies et des solutions digitales.
                <br />À Paris, à Dakar, et à vos côtés.
              </p>
              <a
                className="footer-email"
                href="mailto:contact@webmasteragency.fr"
              >
                <Mail />
                contact@webmasteragency.fr
                <ArrowUpRight />
              </a>
              <div className="social-links">
                <a
                  href="https://www.linkedin.com/company/web-master-agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WMA sur LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin />
                </a>
                <a
                  href="https://www.instagram.com/wmasteragency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WMA sur Instagram"
                  title="Instagram"
                >
                  <Instagram />
                </a>
                <a
                  href="https://www.facebook.com/wmasteragency"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WMA sur Facebook"
                  title="Facebook"
                >
                  <Facebook />
                </a>
              </div>
            </div>
            <nav aria-label="Navigation du pied de page">
              <h3>L’AGENCE</h3>
              {navigation.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                  <ArrowUpRight />
                </Link>
              ))}
            </nav>
            <nav aria-label="Expertises du pied de page">
              <h3>NOS EXPERTISES</h3>
              {services.map((item) => (
                <Link key={item.id} to={`/services#${item.id}`}>
                  {item.title}
                  <ArrowUpRight />
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer-offices">
            <div>
              <h3>
                <MapPin />
                Paris <span>France</span>
              </h3>
              <p>270 Avenue Daumesnil · 75012 Paris</p>
              <a href="tel:+33619564521">
                <Phone />
                +33 6 19 56 45 21
                <ArrowUpRight />
              </a>
            </div>
            <div>
              <h3>
                <MapPin />
                Dakar <span>Sénégal</span>
              </h3>
              <p>Corniche HLM 5 · Dakar</p>
              <a href="tel:+221784552870">
                <Phone />
                +221 78 455 28 70
                <ArrowUpRight />
              </a>
            </div>
            <div>
              <h3>Un talent à partager ?</h3>
              <p>Recrutement & collaborations</p>
              <a href="mailto:recrutement@webmasteragency.fr">
                Rejoindre l’agence
                <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Web Master Agency. Tous droits
              réservés.
            </span>
            <span>
              PARIS <span className="location-dot" /> DAKAR
            </span>
            <span>Conçu avec exigence, par WMA.</span>
          </div>
        </div>
      </footer>
      <div className="floating-tools">
        {wa && (
          <Button variant="tool" asChild className="whatsapp-float">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discuter avec WMA sur WhatsApp"
              title="Discuter sur WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </Button>
        )}
        {scrolled && (
          <Button
            variant="tool"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduced ? "instant" : "smooth",
              })
            }
            aria-label="Revenir en haut"
            title="Revenir en haut"
          >
            <ArrowUp />
          </Button>
        )}
      </div>
    </div>
  );
}
