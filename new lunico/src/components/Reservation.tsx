import { useState, type FormEvent } from "react";
import { MessageCircle, Users, Calendar, Clock, User } from "lucide-react";
import { Reveal } from "./Reveal";
import { whatsappLink } from "@/lib/whatsapp";

export function Reservation() {
  const [form, setForm] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "",
    note: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hi L'unico Cafe, I would like to reserve a table for ${form.guests} ${
      Number(form.guests) === 1 ? "person" : "people"
    }${form.date ? ` on ${form.date}` : ""}${form.time ? ` at ${form.time}` : ""}${
      form.name ? `. Name: ${form.name}` : ""
    }${form.note ? `. Note: ${form.note}` : ""}.`;
    window.open(whatsappLink(msg), "_blank", "noopener");
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 outline-none transition focus:border-[var(--sakura)]/60 focus:bg-white/[0.07]";

  return (
    <section id="reserve" className="relative py-32">
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-pink)" }}
      />
      <div className="container relative mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-[var(--sakura)]">Reservations</span>
          <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-6xl">
            Reserve your <span className="text-gradient-pink not-italic">moment</span>.
          </h2>
          <p className="mt-4 text-foreground/65">
            Submit below and we'll confirm instantly on WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={onSubmit}
            className="mt-12 rounded-3xl glass p-8 sm:p-10"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <User className="h-3.5 w-3.5" /> Your name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Aarya"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <Users className="h-3.5 w-3.5" /> Guests
                </span>
                <input
                  required
                  type="number"
                  min={1}
                  max={30}
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <Calendar className="h-3.5 w-3.5" /> Date
                </span>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  <Clock className="h-3.5 w-3.5" /> Time
                </span>
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={field}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-foreground/60">
                  Anything we should know? (optional)
                </span>
                <textarea
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className={field}
                  placeholder="Window seat, birthday celebration…"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--sakura)] px-6 py-4 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm via WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-foreground/50">
              Opens WhatsApp with your reservation pre-filled.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
