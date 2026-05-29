import about from "@/assets/about.jpg";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-32">
      <div
        className="absolute -left-32 top-20 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-pink)" }}
      />
      <div className="container relative mx-auto grid items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[var(--sakura)]/20 blur-2xl" />
            <img
              src={about}
              alt="Cherry blossom cafe interior"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-[var(--shadow-card)]"
            />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl glass px-6 py-4 sm:block">
              <p className="font-display text-4xl text-gradient-pink">4.7★</p>
              <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">279+ reviews</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Our story</span>
            <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
              A hidden <span className="text-gradient-pink not-italic">cherry blossom</span> escape.
            </h2>
            <p className="mt-6 text-foreground/70 leading-relaxed">
              L'unico Cafe was born from a simple love — slow mornings, handcrafted food, and
              spaces that feel like a quiet exhale. Every dish is prepared fresh in-house,
              air-fried instead of deep-fried, with absolutely nothing frozen.
            </p>
            <p className="mt-4 text-foreground/70 leading-relaxed">
              Step in and you'll find soft pink light, floating sakura, warm laughter and the
              perfect corner for a date, a quiet read, or an intimate celebration.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { k: "100%", v: "Homemade" },
                { k: "Air", v: "Fried" },
                { k: "No", v: "Frozen Food" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl glass p-4">
                  <p className="font-display text-2xl text-gradient-pink">{s.k}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
