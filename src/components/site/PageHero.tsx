import { useRouter, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function PageHero({ eyebrow, title, text, img }: { eyebrow: string; title: string; text: string; img: string }) {
  const router = useRouter();
  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) router.history.back();
    else router.navigate({ to: "/" });
  };
  return (
    <section className="relative overflow-hidden bg-navy pt-20">
      <img src={img} alt="" className="kenburns absolute inset-0 h-full w-full object-cover opacity-35" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/80 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
          <button type="button" onClick={goBack} className="group inline-flex items-center gap-2 rounded-md border border-navy-foreground/25 bg-navy-foreground/5 px-4 py-2 font-medium text-navy-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" /> Retour
          </button>
          <Link to="/" className="text-navy-foreground/60 transition-colors hover:text-accent">Accueil</Link>
          <span className="text-navy-foreground/40">/</span>
          <span className="text-navy-foreground/80">{eyebrow}</span>
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold text-navy-foreground md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-navy-foreground/80">{text}</p>
      </div>
    </section>
  );
}
