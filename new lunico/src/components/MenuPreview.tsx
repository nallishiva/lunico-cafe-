import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";

const menu: Record<string, { name: string; price: string; desc: string }[]> = {
  Waffles: [
    { name: "Triple Chocolate Waffle", price: "₹329", desc: "Three-chocolate cascade, berries" },
    { name: "Strawberry Cream Waffle", price: "₹289", desc: "Fresh strawberries, whipped cream" },
    { name: "Nutella Banana Waffle", price: "₹299", desc: "Warm nutella, caramel banana" },
  ],
  Pizza: [
    { name: "Classic Margherita", price: "₹349", desc: "San marzano, mozzarella, basil" },
    { name: "Paneer Tikka Pizza", price: "₹399", desc: "Smoked paneer, onion, peppers" },
    { name: "Truffle Mushroom", price: "₹449", desc: "Wild mushroom, truffle oil" },
  ],
  Coffee: [
    { name: "Cold Coffee", price: "₹189", desc: "Velvet swirl, cream top" },
    { name: "Sakura Latte", price: "₹229", desc: "Pink rose milk · house special" },
    { name: "Iced Americano", price: "₹169", desc: "Double espresso · clean" },
  ],
  Soups: [
    { name: "Roast Tomato Basil", price: "₹179", desc: "Slow-roasted, garlic toast" },
    { name: "Sweet Corn Cilantro", price: "₹169", desc: "Creamy, fresh herb finish" },
  ],
  "Rice Items": [
    { name: "Kodi Pulao", price: "₹319", desc: "Slow-cooked chicken, spiced rice" },
    { name: "Paneer Curry & Naan", price: "₹349", desc: "Butter garlic naan included" },
    { name: "Veg Biryani", price: "₹279", desc: "Aromatic, dum-cooked" },
  ],
  Desserts: [
    { name: "Rose Petal Cheesecake", price: "₹269", desc: "Light, floral, dreamy" },
    { name: "Sakura Tiramisu", price: "₹289", desc: "Pink cherry blossom layer" },
  ],
  Boba: [
    { name: "Cherry Blossom Boba", price: "₹229", desc: "Pink milk tea, soft pearls" },
    { name: "Classic Brown Sugar", price: "₹199", desc: "Caramelized pearls" },
    { name: "Matcha Boba", price: "₹239", desc: "Ceremonial-grade matcha" },
  ],
};

const categories = Object.keys(menu);

export function MenuPreview() {
  const [active, setActive] = useState(categories[0]);

  return (
    <section id="menu" className="relative py-32">
      <div className="container mx-auto px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Menu Preview</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            Crafted with <span className="text-gradient-pink not-italic">love</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative rounded-full px-5 py-2 text-sm transition-all ${
                  active === c
                    ? "bg-[var(--sakura)] text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "glass text-foreground/70 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="wait">
            {menu[active].map((item, i) => (
              <motion.div
                key={`${active}-${item.name}`}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="group rounded-2xl glass p-6 transition-all hover:bg-white/[0.07] hover:shadow-[var(--shadow-glow)]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl text-foreground">{item.name}</h3>
                  <span className="text-gradient-pink font-medium">{item.price}</span>
                </div>
                <p className="mt-2 text-sm text-foreground/60">{item.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
