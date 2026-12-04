import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { COMPANY, IMAGES } from "@/components/site/data";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { Faq } from "@/components/site/Faq";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & devis | ZIC SARL" },
      { name: "description", content: "Contactez ZIC SARL à Ouèdo, Abomey-Calavi : +229 01 96 52 71 41. Demandez votre devis en ligne." },
      { property: "og:title", content: "Contact & devis | ZIC SARL" },
      { property: "og:description", content: "Parlez-nous de votre projet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons de votre projet" text="Décrivez votre besoin, notre équipe vous répond rapidement avec une première analyse." img={IMAGES.contactMeeting.url} />
      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr] lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold">Nos coordonnées</h2>
            <ul className="mt-8 space-y-6">
              <Item icon={MapPin} t="Adresse">{COMPANY.address}</Item>
              <Item icon={Phone} t="Téléphone">{COMPANY.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block hover:text-primary">{p}</a>)}</Item>
              <Item icon={Mail} t="Email"><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-primary">{COMPANY.email}</a></Item>
              <Item icon={Clock} t="Horaires">Lundi au samedi</Item>
            </ul>
          </Reveal>
          <Reveal delay={100}><ContactForm /></Reveal>
        </div>
      </section>
      <section>
        <iframe
          title="Localisation ZIC SARL"
          src="https://www.google.com/maps?q=Ou%C3%A8do%2C%20Abomey-Calavi%2C%20B%C3%A9nin&output=embed"
          className="h-[450px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
      <Faq />
    </>
  );
}

function Item({ icon: Icon, t, children }: { icon: typeof Mail; t: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></div>
      <div className="min-w-0"><p className="font-semibold">{t}</p><div className="mt-1 text-muted-foreground">{children}</div></div>
    </li>
  );
}
