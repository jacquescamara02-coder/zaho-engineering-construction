import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Loader2, CheckCircle2 } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { SERVICES } from "./data";

const field = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({ mutationFn: send });

  if (m.isSuccess) {
    return (
      <div className="flex flex-col items-center rounded-lg bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="h-14 w-14 text-primary" />
        <h3 className="mt-4 text-2xl font-bold">Merci, votre demande est envoyée</h3>
        <p className="mt-2 text-muted-foreground">Notre équipe l'étudie et vous recontacte rapidement.</p>
        <button onClick={() => m.reset()} className="mt-6 text-sm font-semibold text-primary">Envoyer une autre demande</button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="space-y-5 rounded-lg bg-card p-8 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const raw = Object.fromEntries(new FormData(e.currentTarget));
        const r = contactSchema.safeParse(raw);
        if (!r.success) {
          const errs: Record<string, string> = {};
          r.error.issues.forEach((i) => { const k = String(i.path[0]); if (!errs[k]) errs[k] = i.message; });
          setErrors(errs);
          return;
        }
        setErrors({});
        m.mutate({ data: r.data });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <F label="Nom complet *" name="full_name" err={errors["full_name"]}><input id="full_name" name="full_name" className={field} maxLength={100} /></F>
        <F label="Entreprise" name="company" err={errors["company"]}><input id="company" name="company" className={field} maxLength={120} /></F>
        <F label="Email *" name="email" err={errors["email"]}><input id="email" name="email" type="email" className={field} maxLength={255} /></F>
        <F label="Téléphone *" name="phone" err={errors["phone"]}><input id="phone" name="phone" type="tel" className={field} maxLength={30} /></F>
        <F label="Service souhaité *" name="service" err={errors["service"]}>
          <select id="service" name="service" className={field} defaultValue="">
            <option value="" disabled>Choisir un service</option>
            {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Autre">Autre</option>
          </select>
        </F>
        <F label="Localisation du projet" name="location" err={errors["location"]}><input id="location" name="location" className={field} maxLength={150} /></F>
      </div>
      <F label="Votre message *" name="message" err={errors["message"]}><textarea id="message" name="message" rows={5} className={field} maxLength={2000} /></F>
      {m.isError && <p className="text-sm text-destructive">L'envoi a échoué. Réessayez ou appelez-nous directement.</p>}
      <button disabled={m.isPending} className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70">
        {m.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        {m.isPending ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
    </form>
  );
}

function F({ label, name, err, children }: { label: string; name: string; err: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {err && <p className="mt-1 text-xs text-destructive">{err}</p>}
    </div>
  );
}
