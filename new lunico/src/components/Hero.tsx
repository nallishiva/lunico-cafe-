import { motion } from "framer-motion";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { whatsappLink } from "@/lib/whatsapp";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <motion.img
        src={hero}
        alt="Cherry blossom cafe interior"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div
        className="absolute inset-0 opacity-70"
        style={{ background: "var(--gradient-glow)" }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="inline-block rounded-full border border-[var(--sakura)]/30 bg-[var(--sakura)]/10 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[var(--sakura)]"
        >
          Kompally · Hyderabad
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="mt-8 font-display text-5xl italic leading-[1.05] text-foreground sm:text-7xl md:text-8xl"
        >
          Fresh. <span className="text-gradient-pink not-italic">Homemade.</span>
          <br />
          <span className="font-light">Unforgettable.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl text-base text-foreground/70 sm:text-lg"
        >
          A cozy cherry blossom café experience in Hyderabad — where every meal feels like
          a warm escape.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#reserve"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--sakura)] px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]"
          >
            <Calendar className="h-4 w-4" />
            Reserve Table
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-white/10"
          >
            View Menu
          </a>
          <a
            href={whatsappLink("Hi L'unico Cafe, I would like to reserve a table.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--whatsapp)]/40 bg-[var(--whatsapp)]/10 px-6 py-3 text-sm font-medium text-[var(--whatsapp)] transition-all hover:bg-[var(--whatsapp)]/20"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Booking
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs uppercase tracking-[0.25em] text-foreground/50"
        >
          <span>★ 4.7 Google Rating</span>
          <span>279+ Reviews</span>
          <span>Air-fried · Homemade</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-foreground/40"
      >
        scroll ↓
      </motion.div>
    </section>
  );
}
