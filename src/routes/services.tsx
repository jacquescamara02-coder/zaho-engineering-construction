import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IMAGES, SERVICES } from "@/components/site/data";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Faq } from "@/components/site/Faq";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services | ZIC SARL" },
      { name: "description", content: "Études techniques, réalisation, contrôle, expertises, audit environnemental, BTP, ouvrages d'art et assainissement." },
      { property: "og:title", content: "Nos services | ZIC SARL" },
      { property: "og:description", content: "Huit domaines d'expertise pour vos projets de construction." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Nos services" title="Huit expertises au service de vos projets" text="Nous intervenons sur l'ensemble du cycle de vie de vos ouvrages, de l'étude à l'expertise." img={IMAGES.servicesAerial.url} />
      <section className="py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug}>
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <div className="overflow-hidden rounded-lg"><img src={s.detailImg} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" /></div>
                </div>
                <div>
                  <p className="font-display text-5xl font-bold text-accent/40">0{i + 1}</p>
                  <h2 className="mt-2 text-3xl font-bold">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.desc}</p>
                  <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Faq />
    </>
  );
}
