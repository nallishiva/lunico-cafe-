import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  { name: "Aarya S.", text: "The cherry blossom corner felt like Tokyo in spring. Cozy, aesthetic, and the waffles… unreal.", tags: ["aesthetic", "cozy"] },
  { name: "Rohan M.", text: "Brought my partner for our anniversary. Romantic lighting, homemade food, no frozen anything. Magical.", tags: ["romantic", "homemade"] },
  { name: "Priya K.", text: "Air-fried, healthy, and still indulgent — finally a café that does both. The Kodi Pulao is incredible.", tags: ["healthy", "warm"] },
  { name: "Sahil R.", text: "Boba and cold coffee are top tier. The vibe alone is worth the visit. So relaxing.", tags: ["relaxing", "aesthetic"] },
];

export function Reviews() {
  return (
    <section id="reviews" className="relative py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Loved by guests</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            <span className="text-gradient-pink not-italic">4.7★</span> on Google
          </h2>
          <p className="mt-4 text-foreground/65">From 279+ reviews and counting.</p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <div className="h-full rounded-3xl glass p-8 transition-all hover:bg-white/[0.07]">
                <div className="flex gap-1 text-[var(--sakura)]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 font-display text-xl italic leading-snug text-foreground/90">
                  "{r.text}"
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground/80">— {r.name}</p>
                  <div className="flex gap-2">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[var(--sakura)]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--sakura)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
