import { Flame, Leaf, Heart, Sparkles, Snowflake, PartyPopper } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: Flame, title: "Air-fried cooking", desc: "Crisp, golden, and far lighter than deep-fried." },
  { icon: Snowflake, title: "Nothing frozen", desc: "Ingredients arrive fresh and stay that way." },
  { icon: Heart, title: "Handmade with care", desc: "Recipes that taste of home, every plate." },
  { icon: Leaf, title: "Healthy by design", desc: "Real food, mindful sourcing, balanced menus." },
  { icon: Sparkles, title: "Date-night ambience", desc: "Soft pink light, candles, sakura everywhere." },
  { icon: PartyPopper, title: "Party bookings", desc: "Birthdays, anniversaries, intimate gatherings." },
];

export function Features() {
  return (
    <section className="relative py-32">
      <div
        className="absolute right-0 top-1/3 h-[480px] w-[480px] rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-pink)" }}
      />
      <div className="container relative mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">What makes us special</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            More than a <span className="text-gradient-pink not-italic">café</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="group h-full rounded-3xl glass p-7 transition-all hover:bg-white/[0.08] hover:shadow-[var(--shadow-glow)]">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--sakura)]/15 text-[var(--sakura)] transition-all group-hover:bg-[var(--sakura)]/25 group-hover:shadow-[0_0_30px_oklch(0.86_0.09_10/0.4)]">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
