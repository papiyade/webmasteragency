import { usePageMeta } from "@/hooks/use-page-meta";
// import { IntroAccent } from "@/components/wma/living-intro";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection, Reveal, SiteShell } from "@/components/wma/site-shell";
import { services } from "@/lib/wma-data";
export default function ServicesPage() {
  usePageMeta(
    "Nos services — Les quatre expertises de Web Master Agency",
    "Ingénierie digitale, marketing digital, graphisme et communication, formation et coaching : des expertises complémentaires pour vos projets.",
  );
  return (
    <SiteShell>
      <section className="services-hero">
        <div className="site-container">
          <Reveal className="services-hero-layout">
            <div className="services-hero-copy">
              <span className="eyebrow">
                <span className="tiny-square" /> NOS SERVICES
              </span>

              <h1>
                Des idées ambitieuses.
                <br />
                Des solutions <span>concrètes.</span>
              </h1>

              <p className="services-hero-description">
                Nous transformons les ambitions des entreprises en solutions
                digitales pensées pour répondre à leurs enjeux et accompagner
                leur évolution.
              </p>

              <div className="services-hero-actions">
                <Button asChild variant="agency">
                  <Link to="/contact">
                    Parlons de votre projet <ArrowUpRight />
                  </Link>
                </Button>

                <a href="#services-list" className="services-hero-discover">
                  Explorer nos services <ArrowDown />
                </a>
              </div>
            </div>

            <div className="services-hero-art" aria-hidden="true">
              <div className="services-art-grid" />

              <div className="services-art-frame">
                <div className="services-art-disc animate-bounce [animation-duration:8s]" />

                <div className="services-art-plane animate-bounce [animation-duration:9s] [animation-delay:0.5s]" />

                <div className="services-art-block animate-bounce [animation-duration:10s] [animation-delay:1s]">
                  <div className="services-art-block-face" />
                </div>

                <div className="services-art-small-block" />
                <div className="services-art-line" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="service-sections" id="services-list">
        {services.map((service, i) => (
          <section
            className={`service-detail ${i % 2 === 0 ? "service-right" : "service-left"}`}
            id={service.id}
            key={service.id}
          >
            <div className="service-detail-inner">
              <Reveal className="service-detail-image">
                <img src={service.image} alt={service.alt} loading="lazy" />
                <span>{service.number}</span>
              </Reveal>
              <Reveal className="service-detail-copy">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul>
                  {service.details.map((detail) => (
                    <li key={detail}>
                      <span className="tiny-square" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="inverse">
                  <Link to={`/contact?service=${service.id}`}>
                    Contactez-nous <ArrowUpRight />
                  </Link>
                </Button>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
      {/* <CTASection /> */}
    </SiteShell>
  );
}
