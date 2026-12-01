import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

import { usePageMeta } from "@/hooks/use-page-meta";
import { IntroAccent } from "@/components/wma/living-intro";
import { WhatsAppIcon } from "@/components/wma/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/wma/contact-form";
import { Reveal, SiteShell } from "@/components/wma/site-shell";
import { mapUrl, whatsappUrl } from "@/lib/wma-data";

export default function ContactPage() {
  usePageMeta(
    "Contact — Parlons de votre projet avec Web Master Agency",
    "Contactez WMA à Paris et Dakar pour votre projet digital. Développement web, marketing, création graphique et formation : faisons connaissance.",
  );

  const [params] = useSearchParams();
  const service = params.get("service") ?? undefined;

  const [waMessage, setWaMessage] = useState(
    "Bonjour WMA, je souhaite échanger avec vous au sujet de mon projet.",
  );

  const wa = whatsappUrl(waMessage);

  return (
    <SiteShell>
      {/* HERO CONTACT */}
      <section className="contact-hero site-container">
        <Reveal className="contact-hero-inner">
          <div className="contact-hero-main">
            <IntroAccent />

            <span className="eyebrow">
              <span className="tiny-square" /> ENTRONS EN CONTACT
            </span>

            <h1>
              Donnons vie à votre prochain <span>projet.</span>
            </h1>
          </div>

          <div className="contact-hero-aside">
            <p>
              Vous avez une idée, un besoin ou une ambition à concrétiser ?
              Échangeons sur vos objectifs et imaginons ensemble la meilleure
              façon d'avancer.
            </p>

          </div>
        </Reveal>
      </section>

      {/* COORDONNÉES ET FORMULAIRE */}
      <section className="contact-layout site-container">
        <Reveal className="contact-details">
          <span className="eyebrow">
            À PARIS, À DAKAR, À VOTRE ÉCOUTE.
          </span>

          <div className="contact-office">
            <div className="office-title">
              <h2>
                Paris<span>France</span>
              </h2>
              <MapPin />
            </div>

            <p>
              270 Avenue Daumesnil
              <br />
              75012 Paris, France
            </p>

            <a href="tel:+33619564521">
              +33 6 19 56 45 21 <ArrowUpRight />
            </a>
          </div>

          <div className="contact-office">
            <div className="office-title">
              <h2>
                Dakar<span>Sénégal</span>
              </h2>
              <MapPin />
            </div>

            <p>
              Corniche HLM 5
              <br />
              Dakar, Sénégal
            </p>

            <a href="tel:+221784552870">
              +221 78 455 28 70 <ArrowUpRight />
            </a>
          </div>

          <div className="contact-emails">
            <a href="mailto:contact@webmasteragency.fr">
              contact@webmasteragency.fr <ArrowUpRight />
            </a>

            <span>RECRUTEMENT & COLLABORATIONS</span>

            <a href="mailto:recrutement@webmasteragency.fr">
              recrutement@webmasteragency.fr <ArrowUpRight />
            </a>
          </div>

          {wa && (
            <div className="contact-whatsapp">
              <label htmlFor="whatsapp-message">
                Votre message WhatsApp
              </label>

              <textarea
                id="whatsapp-message"
                rows={3}
                value={waMessage}
                onChange={(event) => setWaMessage(event.target.value)}
              />

              <Button asChild variant="agency">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> Discuter sur WhatsApp
                </a>
              </Button>
            </div>
          )}
        </Reveal>

        <Reveal>
          <ContactForm {...(service ? { service } : {})} />
        </Reveal>
      </section>

      {/* LOCALISATION */}
      <section className="map-section">
        <div className="site-container map-heading">
          <span className="eyebrow">
            <span className="tiny-square" /> RETROUVONS-NOUS À PARIS
          </span>

          <span>270 Avenue Daumesnil · 75012</span>
        </div>

        <iframe
          src={mapUrl}
          title="Localisation WMA — 270 Avenue Daumesnil, Paris"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </SiteShell>
  );
}
