import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Eye, Gem } from "lucide-react";
import { IMAGES } from "@/components/site/data";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, CountUp } from "@/components/site/Reveal";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos | ZIC SARL" },
      { name: "description", content: "Découvrez Zaho Ingénierie & Construction, bureau d'études et entreprise de construction basé à Abomey-Calavi." },
      { property: "og:title", content: "À propos | ZIC SARL" },
      { property: "og:description", content: "Notre mission, nos valeurs et notre méthode." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="À propos" title="L'ingénierie au service de vos ambitions" text="ZAHO INGÉNIERIE & CONSTRUCTION (ZIC) SARL accompagne particuliers, entreprises et institutions dans la conception et la réalisation d'ouvrages fiables." img={IMAGES.aboutOffice.url} />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Qui sommes-nous</p>
            <h2 className="mt-3 text-4xl font-bold">Un bureau d'études et une entreprise de construction réunis</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">Basée aux logements sociaux de Ouèdo, dans la commune d'Abomey-Calavi, ZIC SARL réunit des ingénieurs, experts et techniciens autour d'un objectif : livrer des ouvrages sûrs, durables et conformes, dans le respect des budgets et des délais.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Notre force tient à notre approche intégrée. Études techniques, réalisation, contrôle et expertise sont pilotés par la même équipe, ce qui garantit cohérence et transparence à chaque étape.</p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[{ n: 120, s: "+", l: "Projets" }, { n: 10, s: "+", l: "Ans d'expérience" }, { n: 25, s: "+", l: "Collaborateurs" }].map((s) => (
                <div key={s.l}><p className="font-display text-3xl font-bold text-primary"><CountUp to={s.n} suffix={s.s} /></p><p className="text-sm text-muted-foreground">{s.l}</p></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}><img src={IMAGES.aboutBuilding.url} alt="Logements réalisés" loading="lazy" className="rounded-lg shadow-xl" /></Reveal>
        </div>
      </section>
      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 lg:px-8">
          {[
            { i: Target, t: "Notre mission", d: "Apporter des solutions d'ingénierie et de construction fiables qui améliorent durablement le cadre de vie." },
            { i: Eye, t: "Notre vision", d: "Devenir une référence de l'ingénierie et du BTP au Bénin et en Afrique de l'Ouest." },
            { i: Gem, t: "Nos valeurs", d: "Rigueur, intégrité, sécurité, innovation et respect de l'environnement." },
          ].map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={k * 100}>
              <div className="h-full rounded-lg bg-card p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10"><Icon className="h-6 w-6 text-primary" /></div>
                <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal><p className="text-sm font-semibold uppercase tracking-widest text-accent">Notre méthode</p><h2 className="mt-3 text-4xl font-bold">Quatre étapes, un seul interlocuteur</h2></Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[["01", "Écoute", "Analyse de vos besoins et visite du site."], ["02", "Étude", "Conception, calculs et chiffrage détaillé."], ["03", "Réalisation", "Exécution des travaux et suivi rigoureux."], ["04", "Contrôle", "Vérifications, essais et réception de l'ouvrage."]].map(([n, t, d], k) => (
              <Reveal key={n} delay={k * 100}>
                <div className="border-t-2 border-accent pt-6"><p className="font-display text-3xl font-bold text-primary">{n}</p><h3 className="mt-3 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14"><Link to="/contact" className="inline-block rounded-md bg-primary px-8 py-4 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5">Discuter de votre projet</Link></Reveal>
        </div>
      </section>
    </>
  );
}
