import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, SERVICES } from "./data";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-1">
          <p className="font-display text-2xl font-bold">ZIC <span className="text-accent">SARL</span></p>
          <p className="mt-4 text-sm leading-relaxed text-navy-foreground/70">{COMPANY.name}. {COMPANY.tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            <li><Link to="/" className="hover:text-accent">Accueil</Link></li>
            <li><Link to="/a-propos" className="hover:text-accent">À propos</Link></li>
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            {SERVICES.slice(0, 6).map((s) => <li key={s.slug}>{s.title}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{COMPANY.address}</li>
            {COMPANY.phones.map((p) => <li key={p} className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${COMPANY.email}`} className="break-all">{COMPANY.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 py-6 text-center text-xs text-navy-foreground/60">
        © {new Date().getFullYear()} {COMPANY.name} (ZIC) SARL. Tous droits réservés.
      </div>
    </footer>
  );
}
