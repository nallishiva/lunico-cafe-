import { motion } from "framer-motion";
import waffle from "@/assets/waffle.jpg";
import crunch from "@/assets/crunchrooms.jpg";
import pulao from "@/assets/pulao.jpg";
import pizza from "@/assets/pizza.jpg";
import boba from "@/assets/boba.jpg";
import coffee from "@/assets/coffee.jpg";
import { Reveal } from "./Reveal";

const dishes = [
  { name: "Triple Chocolate Waffle", note: "Berries · dripping chocolate", img: waffle },
  { name: "Crunchrooms", note: "Air-fried · golden crisp", img: crunch },
  { name: "Kodi Pulao", note: "Slow-cooked · spiced rice", img: pulao },
  { name: "Wood-fired Pizza", note: "Stone-baked · fresh basil", img: pizza },
  { name: "Boba", note: "Cherry blossom · pearls", img: boba },
  { name: "Cold Coffee", note: "Velvet swirl · cream top", img: coffee },
];

export function Signature() {
  return (
    <section className="relative py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Signatures</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            Dishes that <span className="text-gradient-pink not-italic">linger</span>.
          </h2>
          <p className="mt-4 text-foreground/65">
            Curated favorites our guests come back for, again and again.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.06}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative overflow-hidden rounded-3xl glass"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle at 50% 100%, oklch(0.86 0.09 10 / 0.4), transparent 60%)" }}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-foreground">{d.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.25em] text-foreground/60">{d.note}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
