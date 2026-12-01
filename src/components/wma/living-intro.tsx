import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Megaphone,
  Palette,
  GraduationCap,
} from "lucide-react";
import { services } from "@/lib/wma-data";
import logoWma from "@/assets/images/logo-wma.png";

const expertiseItems = [
  {
    number: "01",
    title: "Ingénierie digitale",
    detail: "Développement & technologie",
    icon: Code2,
    className: "engineering",
  },
  {
    number: "02",
    title: "Marketing digital",
    detail: "Stratégie & visibilité",
    icon: Megaphone,
    className: "marketing",
  },
  {
    number: "03",
    title: "Graphisme & communication",
    detail: "Identité & création visuelle",
    icon: Palette,
    className: "design",
  },
  {
    number: "04",
    title: "Formation & coaching",
    detail: "Transmission & progression",
    icon: GraduationCap,
    className: "training",
  },
];

/** Décoration animée de l'introduction. */
export function IntroAccent() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="intro-accent"
      initial={false}
      animate={reduced ? {} : { y: [0, -14, 0], rotate: [0, 8, 0] }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <ArrowUpRight />
      <span />
      <span />
    </motion.div>
  );
}

/** Présentation de la connexion entre les implantations de l'agence. */
export function AgencyConnection() {
  const reduced = useReducedMotion();
  const image = services[0];

  return (
    <div className="agency-connection">
      <div className="connection-cities">
        <span>PARIS</span>
        <span className="connection-line" />
        <span>DAKAR</span>
      </div>

      <motion.div
        className="connection-image"
        initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.img
          src={image.image}
          alt=""
          loading="lazy"
          initial={false}
          animate={reduced ? {} : { scale: [1, 1.12, 1], x: [0, -9, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.span
          className="connection-arrow"
          aria-hidden="true"
          initial={false}
          animate={reduced ? {} : { x: [0, 12, 0], y: [0, -12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowUpRight />
        </motion.span>

        <span className="connection-caption">
          Deux horizons.
          <br />
          Une même exigence.
        </span>
      </motion.div>
    </div>
  );
}

/** Composition visuelle du hero de la page Agence. */
export function AgencyHeroVisual() {
  const reduced = useReducedMotion();

  return (
    <div
      className="agency-hero-visual"
      role="group"
      aria-label="Les quatre expertises de Web Master Agency"
    >
      {/* Cercles orbitaux fixes */}
      <div
        className="agency-visual-orbit agency-visual-orbit-outer"
        aria-hidden="true"
      />
      <div
        className="agency-visual-orbit agency-visual-orbit-inner"
        aria-hidden="true"
      />

      {/* Trajectoire circulaire du logo */}
      <div className="agency-logo-orbit" aria-hidden="true">
        <div className="agency-logo-orbit-position">
          <div className="agency-logo-orbit-counter">
            <img
              src={logoWma}
              alt=""
              className="agency-core-logo"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Cartes des quatre expertises */}
      {expertiseItems.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.number}
            className={`agency-expertise-card agency-expertise-${item.className}`}
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.65,
              delay: reduced ? 0 : 0.12 * (index + 1),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="agency-expertise-card-top">
              <span>{item.number}</span>
              <Icon aria-hidden="true" />
            </div>

            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
