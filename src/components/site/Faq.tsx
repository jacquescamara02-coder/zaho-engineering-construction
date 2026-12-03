import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "./data";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.5fr] lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">FAQ</p>
          <h2 className="mt-3 text-4xl font-bold text-foreground">Questions fréquentes</h2>
          <p className="mt-4 text-muted-foreground">Les réponses aux questions que nos clients nous posent le plus souvent. Une autre question ? Écrivez-nous.</p>
        </Reveal>
        <Reveal delay={100}>
          <Accordion type="single" collapsible className="rounded-lg bg-card px-6 shadow-sm">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
