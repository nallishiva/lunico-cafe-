import { Phone, MapPin, Clock, Instagram, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { ADDRESS, PHONE_DISPLAY, whatsappLink } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Visit Us</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            Find your <span className="text-gradient-pink not-italic">escape</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4">
              <InfoCard icon={<MapPin className="h-5 w-5" />} title="Address">
                <p className="text-sm leading-relaxed text-foreground/70">{ADDRESS}</p>
              </InfoCard>
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={<Phone className="h-5 w-5" />} title="Call us">
                  <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`} className="text-sm text-foreground/85 hover:text-[var(--sakura)]">
                    {PHONE_DISPLAY}
                  </a>
                </InfoCard>
                <InfoCard icon={<Clock className="h-5 w-5" />} title="Hours">
                  <p className="text-sm text-foreground/70">Open daily</p>
                  <p className="text-sm text-foreground/70">11:00 AM – 11:00 PM</p>
                </InfoCard>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm text-foreground transition hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" /> Click to Call
                </a>
                <a
                  href={whatsappLink("Hi L'unico Cafe, I have a question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--whatsapp)]/15 border border-[var(--whatsapp)]/40 px-5 py-3 text-sm text-[var(--whatsapp)] transition hover:bg-[var(--whatsapp)]/25"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm text-foreground transition hover:bg-white/10"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-3xl glass">
              <iframe
                title="L'unico Cafe location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl glass p-6">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sakura)]/15 text-[var(--sakura)]">
        {icon}
      </div>
      <h3 className="font-display text-lg text-foreground">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}
