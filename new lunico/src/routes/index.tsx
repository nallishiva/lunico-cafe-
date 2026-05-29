import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Signature } from "@/components/Signature";
import { Features } from "@/components/Features";
import { MenuPreview } from "@/components/MenuPreview";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Reservation } from "@/components/Reservation";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SakuraPetals } from "@/components/SakuraPetals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "L'unico Cafe — Cherry Blossom Café in Hyderabad" },
      {
        name: "description",
        content:
          "L'unico Cafe in Kompally, Hyderabad — a cozy cherry blossom café with homemade, air-fried food, dreamy ambience, and WhatsApp reservations. 4.7★ · 279+ reviews.",
      },
      { property: "og:title", content: "L'unico Cafe — Cherry Blossom Café in Hyderabad" },
      {
        property: "og:description",
        content:
          "Fresh. Homemade. Unforgettable. A cozy cherry blossom café experience in Hyderabad.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <SakuraPetals />
      <Navbar />
      <Hero />
      <About />
      <Signature />
      <Features />
      <MenuPreview />
      <Gallery />
      <Reviews />
      <Reservation />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
