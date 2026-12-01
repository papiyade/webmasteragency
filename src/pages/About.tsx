import { usePageMeta } from "@/hooks/use-page-meta";
import { AgencyHeroVisual } from "@/components/wma/living-intro";
import {
  AgencyPartners,
  AgencyTestimonials,
} from "@/components/wma/agency-social-proof";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CTASection,
  Reveal,
  SectionHeading,
  SiteShell,
} from "@/components/wma/site-shell";
import { services } from "@/lib/wma-data";
export default function AgencyPage() {
  usePageMeta(
    "L’agence — Web Master Agency, Paris & Dakar",
    "Découvrez WMA, notre philosophie et nos valeurs : excellence, partage, collaboration et écoute. Une agence digitale à vos côtés à Paris et Dakar.",
  );
  return (
    <SiteShell>

<section className="agency-page-intro">
  <div className="site-container">
    <Reveal className="agency-hero-layout">
      <div className="agency-hero-copy">
        <div className="agency-hero-heading-row">
          <span className="eyebrow">
            <span className="tiny-square" />
            L’AGENCE
          </span>
          {/* <span className="agency-hero-location">
            PARIS · DAKAR
          </span> */}
        </div>

        <h1>
          Nous donnons forme à vos ambitions{" "}
          <span>digitales.</span>
        </h1>

        <p className="agency-hero-description">
          Web Master Agency accompagne les entreprises dans leur
          développement numérique à travers l’ingénierie digitale,
          le marketing, la création graphique et la formation.
        </p>

        <div className="agency-hero-actions">
          <Button asChild className="agency-button agency-button-primary">
            <Link to="/contact">
              Parlons de votre projet
              <ArrowUpRight />
            </Link>
          </Button>

          <Button asChild variant="link" className="agency-hero-secondary">
            <Link to="/services">
              Découvrir nos expertises
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>

      <AgencyHeroVisual />
    </Reveal>
  </div>
</section>

      <section className="agency-photo">
        <img src={services[3].image} alt={services[3].alt} />
        <div className="site-container">
          <span>LA COLLABORATION COMME POINT DE DÉPART.</span>
        </div>
      </section>
      <section className="agency-story site-container">
        <Reveal className="intro-grid">
          <SectionHeading label="NOTRE CONVICTION">
            La technologie
            <br />
            n’est qu’un début.
          </SectionHeading>
          <div>
            <h3>
              Ce qui compte, c’est ce qu’elle
              <br />
              vous permet d’accomplir.
            </h3>
            <p>
              Nous mettons à votre disposition une large gamme de solutions
              innovantes pour optimiser votre présence digitale et atteindre vos
              objectifs.
            </p>
            <p>
              Nous avons accompagné des entreprises européennes et africaines
              dans leurs projets de systèmes d’information, de création de sites
              web, de développement d’applications et dans la mise en œuvre de
              leur stratégie digitale.
            </p>
            <p>
              Notre méthodologie, notre approche et notre capacité à répondre de
              manière précise aux besoins de nos clients nous permettent de nous
              démarquer.
            </p>
            <Button asChild variant="link">
              <Link to="/services">
                Explorer nos expertises <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
      <section className="values-section">
        <div className="site-container">
          <Reveal>
            <span className="eyebrow">
              <span className="tiny-square" /> CE QUI NOUS ANIME
            </span>
            <h2>
              « Nos valeurs reposent sur le culte de <span>l’excellence</span>,
              le partage, la collaboration et l’écoute. »
            </h2>
          </Reveal>
          <div className="values-grid">
            {[
              {
                title: "Excellence",
                text: "Apporter une réponse soignée et adaptée à chaque projet.",
              },
              {
                title: "Partage",
                text: "Transmettre nos connaissances pour vous donner les moyens d’avancer.",
              },
              {
                title: "Collaboration",
                text: "Construire ensemble, avec un dialogue ouvert à chaque étape.",
              },
              {
                title: "Écoute",
                text: "Comprendre vos enjeux avant de dessiner les solutions.",
              },
            ].map((value, i) => (
              <Reveal key={value.title} delay={i * 0.07}>
                <span className="value-number">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <AgencyPartners />
      <AgencyTestimonials />
    </SiteShell>
  );
}
