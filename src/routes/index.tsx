import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock, Award, Users } from "lucide-react";
import { IMAGES, SERVICES, COMPANY } from "@/components/site/data";
import { Reveal, CountUp } from "@/components/site/Reveal";
import { Faq } from "@/components/site/Faq";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZIC SARL | Ingénierie & Construction au Bénin" },
      { name: "description", content: "Études techniques, réalisation, contrôle, expertise, audit environnemental, BTP et assainissement à Abomey-Calavi, Bénin." },
      { property: "og:title", content: "ZIC SARL | Ingénierie & Construction au Bénin" },
      { property: "og:description", content: "Construire avec expertise, bâtir pour l'avenir." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS = [
  { n: 120, s: "+", l: "Projets livrés" },
  { n: 10, s: "+", l: "Années d'expérience" },
  { n: 8, s: "", l: "Domaines d'expertise" },
  { n: 98, s: "%", l: "Clients satisfaits" },
];

function Index() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-navy">
        <img src={IMAGES.hero.url} alt="Chantier de construction ZIC SARL" className="kenburns absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/75 to-navy/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pt-20 lg:px-8">
          <Reveal>
            <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
              <span className="h-px w-10 bg-accent" /> Ingénierie & Construction
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.05] text-navy-foreground md:text-7xl">
              Construire avec expertise, <span className="text-accent">bâtir pour l'avenir.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-navy-foreground/80">
              De l'étude technique à la livraison, ZIC SARL conçoit, réalise et contrôle des ouvrages durables au Bénin, avec la rigueur des standards internationaux.
            </p>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-md bg-accent px-8 py-4 font-semibold text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5">
              Demander un devis <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border shadow-xl md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="bg-card p-8 text-center">
              <p className="font-display text-4xl font-bold text-primary"><CountUp to={s.n} suffix={s.s} /></p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Nos services</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-bold">Une expertise complète, du plan à la réception</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary">Tous nos services <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 80}>
                <Link to="/services" className="group block h-full overflow-hidden rounded-lg border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="aspect-[4/3] overflow-hidden"><img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-accent">0{i + 1}</p>
                    <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-navy-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <img src={IMAGES.etudes.url} alt="Ingénieurs ZIC" loading="lazy" className="rounded-lg" />
              <div className="absolute -bottom-6 -right-6 hidden rounded-lg bg-accent p-6 text-accent-foreground md:block">
                <p className="font-display text-3xl font-bold">100%</p><p className="text-sm">Engagement qualité</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Pourquoi ZIC</p>
            <h2 className="mt-3 text-4xl font-bold">Un partenaire unique pour des ouvrages qui durent</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {[
                { i: ShieldCheck, t: "Sécurité & normes", d: "Respect strict des normes de construction et de sécurité." },
                { i: Clock, t: "Délais maîtrisés", d: "Planification rigoureuse et suivi en temps réel." },
                { i: Award, t: "Qualité certifiée", d: "Contrôle à chaque étape, des matériaux à la finition." },
                { i: Users, t: "Équipe pluridisciplinaire", d: "Ingénieurs, experts et techniciens qualifiés." },
              ].map(({ i: Icon, t, d }) => (
                <div key={t}>
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-3 font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-navy-foreground/70">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Réalisations</p>
            <h2 className="mt-3 text-4xl font-bold">Nos domaines d'intervention</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            {[
              { img: IMAGES.ouvrage.url, t: "Ouvrages d'art", c: "md:col-span-2 md:row-span-2" },
              { img: IMAGES.logements.url, t: "Logements", c: "" },
              { img: IMAGES.assainissement.url, t: "Assainissement", c: "" },
            ].map((g, i) => (
              <Reveal key={g.t} delay={i * 100} className={g.c}>
                <div className="group relative h-full min-h-64 overflow-hidden rounded-lg">
                  <img src={g.img} alt={g.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" />
                  <p className="absolute bottom-6 left-6 font-display text-xl font-semibold text-navy-foreground">{g.t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      <section className="bg-primary py-20">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 text-center md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">Un projet en vue ?</h2>
            <p className="mt-3 text-primary-foreground/80">Parlons-en. Appelez le {COMPANY.phones[0]} ou envoyez-nous votre demande.</p>
          </div>
          <Link to="/contact" className="shrink-0 rounded-md bg-accent px-8 py-4 font-semibold text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5">Demander un devis</Link>
        </Reveal>
      </section>
    </>
  );
}
