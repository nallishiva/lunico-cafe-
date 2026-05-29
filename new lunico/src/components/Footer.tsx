import { Instagram, MessageCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, whatsappLink } from "@/lib/whatsapp";

const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16">
      <div className="container mx-auto grid gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <h3 className="font-display text-3xl">
            <span className="text-gradient-pink">L'unico</span> <span className="font-light">Cafe</span>
          </h3>
          <p className="mt-3 max-w-md font-display text-xl italic text-foreground/75">
            "Where every meal feels like a warm escape."
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-foreground/50">Explore</p>
          <ul className="space-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-foreground/70 hover:text-[var(--sakura)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-foreground/50">Connect</p>
          <div className="flex flex-col gap-3">
            <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground">
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappLink("Hi L'unico Cafe.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-[var(--whatsapp)]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground">
              <Instagram className="h-4 w-4" /> @lunicocafe
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 px-6 pt-8 text-xs text-foreground/50 sm:flex-row">
        <p>© {new Date().getFullYear()} L'unico Cafe — Kompally, Hyderabad.</p>
        <p>Crafted with cherry blossoms & care.</p>
      </div>
    </footer>
  );
}
