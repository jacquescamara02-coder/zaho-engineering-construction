import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      full_name: data.full_name,
      company: data.company || null,
      email: data.email,
      phone: data.phone,
      service: data.service,
      location: data.location || null,
      message: data.message,
    });
    if (error) {
      console.error("contact insert failed", error);
      throw new Error("Envoi impossible");
    }
    return { ok: true };
  });
