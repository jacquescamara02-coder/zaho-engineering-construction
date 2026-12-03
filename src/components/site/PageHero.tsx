export function PageHero({ eyebrow, title, text, img }: { eyebrow: string; title: string; text: string; img: string }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-20">
      <img src={img} alt="" className="kenburns absolute inset-0 h-full w-full object-cover opacity-35" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/80 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold text-navy-foreground md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-navy-foreground/80">{text}</p>
      </div>
    </section>
  );
}
