import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clientTestimonials, partners } from "@/lib/wma-social-proof";
import { Reveal, SectionHeading } from "./site-shell";

export function AgencyPartners() {
  const reduced = useReducedMotion();
  const [viewportRef, carousel] = useEmblaCarousel(
    { loop: true, align: "center", dragFree: true },
    reduced
      ? []
      : [
          AutoScroll({
            speed: 0.7,
            startDelay: 400,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
            stopOnFocusIn: true,
          }),
        ],
  );
  const [centered, setCentered] = useState(-1);
  const updateCenter = useCallback(() => {
    if (!carousel) return;
    const viewport = carousel.rootNode().getBoundingClientRect();
    const center = viewport.left + viewport.width / 2;
    let closest = -1;
    let distance = Infinity;
    carousel.slideNodes().forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const nextDistance = Math.abs(rect.left + rect.width / 2 - center);
      if (nextDistance < distance) {
        distance = nextDistance;
        closest = index;
      }
    });
    setCentered(closest);
  }, [carousel]);
  useEffect(() => {
    if (!carousel) return;
    updateCenter();
    carousel.on("scroll", updateCenter).on("reInit", updateCenter);
    return () => {
      carousel.off("scroll", updateCenter).off("reInit", updateCenter);
    };
  }, [carousel, updateCenter]);
  return (
    <section className="partners-section">
      <div className="site-container">
        <Reveal className="partners-heading">
          <SectionHeading label="NOS PARTENAIRES">
            Des liens qui font
            <br />
            <span className="text-primary">avancer.</span>
          </SectionHeading>
          <div className="testimonial-controls">
          </div>
        </Reveal>
        <div
          className="partner-viewport"
          ref={viewportRef}
          role="region"
          aria-label="Logos des partenaires"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              carousel?.scrollNext();
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              carousel?.scrollPrev();
            }
          }}
        >
          <div className="partner-track">
            {partners.map((partner, index) => (
              <div
                className={`partner-logo ${index === centered ? "partner-centered" : ""}`}
                key={partner.name}
              >
                <img src={partner.image} alt={partner.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AgencyTestimonials() {
  const reduced = useReducedMotion();
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: clientTestimonials.length > 1,
    align: "start",
  });
  const [selected, setSelected] = useState(0);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const update = useCallback(() => {
    if (!carousel) return;
    setSelected(carousel.selectedScrollSnap());
    setCanPrevious(carousel.canScrollPrev());
    setCanNext(carousel.canScrollNext());
  }, [carousel]);
  useEffect(() => {
    if (!carousel) return;
    update();
    carousel.on("select", update).on("reInit", update);
    return () => {
      carousel.off("select", update).off("reInit", update);
    };
  }, [carousel, update]);
  if (!clientTestimonials.length) return null;
  return (
    <section className="testimonials-section" aria-label="Témoignages clients">
      <div className="site-container">
        <Reveal className="testimonials-heading">
          <SectionHeading label="TÉMOIGNAGES CLIENTS">
            La parole est
            <br />à nos clients.
          </SectionHeading>
          <div className="testimonial-controls">
            <Button
              variant="tool"
              aria-label="Témoignage précédent"
              title="Précédent"
              disabled={!canPrevious}
              onClick={() => carousel?.scrollPrev()}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="tool"
              aria-label="Témoignage suivant"
              title="Suivant"
              disabled={!canNext}
              onClick={() => carousel?.scrollNext()}
            >
              <ArrowRight />
            </Button>
          </div>
        </Reveal>
        <div
          className="testimonial-viewport"
          ref={viewportRef}
          role="region"
          aria-roledescription="carrousel"
          aria-label="Avis clients"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              carousel?.scrollNext();
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              carousel?.scrollPrev();
            }
          }}
        >
          <div className="testimonial-track">
            {clientTestimonials.map((item, index) => (
              <article
                className="testimonial-slide"
                key={item.id}
                role="group"
                aria-roledescription="diapositive"
                aria-label={`${index + 1} sur ${clientTestimonials.length}`}
              >
                <motion.div
                  className="testimonial-bubble"
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Quote
                    aria-hidden="true"
                    className="testimonial-quote-icon"
                  />
                  <blockquote>« {item.quote} »</blockquote>
                  <div
                    className="testimonial-rating"
                    aria-label={`${item.rating} étoiles sur 5`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className={i < item.rating ? "rated-star" : ""}
                      />
                    ))}
                  </div>
                </motion.div>
                <div className="testimonial-author">
                  <img src={item.logo} alt={item.organization} loading="lazy" />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.organization}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="testimonial-position" aria-live="polite">
          {selected + 1} / {clientTestimonials.length}
        </p>
      </div>
    </section>
  );
}
