"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/shared/section-header";

const rules = [
  {
    id: "circle",
    title: "The Circle",
    description: "The circular arena is the championship. Black matte floor, white competition boundary, gold championship outline. 360° audience. No cage. No ropes.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-48 w-48" aria-hidden>
        <circle cx="100" cy="100" r="90" fill="#111" stroke="#232323" strokeWidth="2" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="8 4" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="#D4AF37" strokeWidth="3" />
        <text x="100" y="105" textAnchor="middle" fill="#D4AF37" fontSize="14" fontFamily="sans-serif">KOTC</text>
      </svg>
    ),
  },
  {
    id: "pushout",
    title: "Push-Out Victory",
    description: "Force your opponent completely outside the white competition boundary to win the round. Nothing else wins.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-48 w-48" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <circle cx="155" cy="100" r="12" fill="#C1121F" />
        <motion.circle cx="155" cy="100" r="20" fill="none" stroke="#C1121F" strokeWidth="1" animate={{ r: [20, 30, 20], opacity: [1, 0, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <text x="100" y="185" textAnchor="middle" fill="#F5F5F5" fontSize="10">OUTSIDE = ROUND WIN</text>
      </svg>
    ),
  },
  {
    id: "ko",
    title: "KO & TKO",
    description: "Immediate victory by knockout, technical knockout, doctor stoppage, or corner stoppage. Athlete safety is paramount.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-48 w-48" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <text x="100" y="90" textAnchor="middle" fill="#C1121F" fontSize="28" fontWeight="bold">KO</text>
        <text x="100" y="115" textAnchor="middle" fill="#F5F5F5" fontSize="10">IMMEDIATE STOP</text>
      </svg>
    ),
  },
  {
    id: "reset",
    title: "Ground Reset",
    description: "Ground fighting is NOT part of KOTC. If both athletes go to the ground, the referee immediately resets fighters standing in the center.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-48 w-48" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <line x1="60" y1="130" x2="140" y2="130" stroke="#C1121F" strokeWidth="2" strokeDasharray="4 4" />
        <text x="100" y="150" textAnchor="middle" fill="#C1121F" fontSize="9">NO GROUND FIGHTING</text>
        <circle cx="100" cy="80" r="8" fill="#D4AF37" />
        <circle cx="85" cy="95" r="8" fill="#F5F5F5" />
        <circle cx="115" cy="95" r="8" fill="#F5F5F5" />
        <text x="100" y="65" textAnchor="middle" fill="#D4AF37" fontSize="8">RESET</text>
      </svg>
    ),
  },
];

const legalTechniques = ["Punches", "Boxing", "Kicks", "Knees", "Clinch", "Dirty Boxing", "Wrestling", "Greco Wrestling", "Freestyle Wrestling", "Sambo", "Judo Throws", "Trips", "Sweeps", "Pushes", "Body Locks", "Hip Throws", "Foot Sweeps", "Suplexes"];
const illegalTechniques = ["Ground and Pound", "Submissions", "Guard", "Mount", "Strikes on grounded opponent"];

export function RulesContent() {
  return (
    <>
      <PageHero title="The Rules" subtitle="One circle. One rule. Control the arena or lose the fight." />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            {rules.map((rule, i) => (
              <motion.div
                key={rule.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center border border-border bg-surface p-8 text-center sm:flex-row sm:text-left"
              >
                <div className="shrink-0">{rule.svg}</div>
                <div className="sm:ml-8">
                  <h2 className="font-display text-2xl tracking-widest text-foreground">{rule.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{rule.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-10 text-center font-display text-3xl tracking-widest">Match Format</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-border bg-background p-8">
              <h3 className="font-display text-xl tracking-widest text-gold">Standard Match</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>3 Rounds × 3 Minutes</li>
                <li>60 Second Rest Between Rounds</li>
                <li>First to Win 2 Rounds Wins</li>
              </ul>
            </div>
            <div className="border border-gold/30 bg-background p-8">
              <h3 className="font-display text-xl tracking-widest text-gold">Championship Match</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>6 Rounds × 3 Minutes</li>
                <li>60 Second Rest Between Rounds</li>
                <li>First to Win 4 Rounds Wins</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl tracking-widest text-foreground">Legal Techniques</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {legalTechniques.map((t) => (
                  <span key={t} className="border border-border bg-surface px-3 py-1.5 text-xs uppercase tracking-wider text-foreground">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-3xl tracking-widest text-red">Not Allowed</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {illegalTechniques.map((t) => (
                  <span key={t} className="border border-red/30 bg-red/5 px-3 py-1.5 text-xs uppercase tracking-wider text-red">{t}</span>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">No judges. No decisions. No points. Only control the circle.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
