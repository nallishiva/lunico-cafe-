import g1 from "@/assets/gallery1.jpg";
import g2 from "@/assets/gallery2.jpg";
import g3 from "@/assets/gallery3.jpg";
import g4 from "@/assets/gallery4.jpg";
import g5 from "@/assets/gallery5.jpg";
import g6 from "@/assets/gallery6.jpg";
import about from "@/assets/about.jpg";
import waffle from "@/assets/waffle.jpg";
import { Reveal } from "./Reveal";

const images = [
  { src: g1, alt: "Cozy cafe corner", span: "row-span-2" },
  { src: g2, alt: "Rose petal dessert", span: "" },
  { src: g3, alt: "Latte art coffee", span: "row-span-2" },
  { src: g4, alt: "Cherry blossoms", span: "" },
  { src: about, alt: "Cherry blossom ceiling", span: "" },
  { src: g5, alt: "Strawberry waffle", span: "row-span-2" },
  { src: waffle, alt: "Chocolate waffle", span: "" },
  { src: g6, alt: "Romantic table for two", span: "" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Moments</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            A look inside the <span className="text-gradient-pink not-italic">dream</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[220px]">
          {images.map((img, i) => (
            <Reveal key={i} delay={i * 0.04} className={`group relative overflow-hidden rounded-2xl ${img.span}`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
