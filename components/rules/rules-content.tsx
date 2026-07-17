"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PageHero } from "@/components/shared/section-header";

const rules = [
  {
    id: "circle",
    title: "The Circle",
    description:
      "The circular arena is the championship. Black matte floor, white competition boundary, gold championship outline. 360° audience. No cage. No ropes.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-44 w-44 md:h-52 md:w-52" aria-hidden>
        <circle cx="100" cy="100" r="90" fill="#0A0A0A" stroke="#232323" strokeWidth="2" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" strokeDasharray="8 4" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="#D4AF37" strokeWidth="3" />
        <text x="100" y="105" textAnchor="middle" fill="#D4AF37" fontSize="16" letterSpacing="2">
          KOTC
        </text>
      </svg>
    ),
  },
  {
    id: "pushout",
    title: "Push-Out Victory",
    description:
      "Force your opponent completely outside the white competition boundary to win the round. Nothing else wins.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-44 w-44 md:h-52 md:w-52" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <circle cx="155" cy="100" r="12" fill="#C1121F" />
        <motion.circle
          cx="155"
          cy="100"
          r="20"
          fill="none"
          stroke="#C1121F"
          strokeWidth="1"
          animate={{ r: [20, 32, 20], opacity: [1, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <text x="100" y="185" textAnchor="middle" fill="#F5F5F5" fontSize="9" letterSpacing="1">
          OUTSIDE = ROUND WIN
        </text>
      </svg>
    ),
  },
  {
    id: "ko",
    title: "KO & TKO",
    description:
      "Immediate victory by knockout, technical knockout, doctor stoppage, or corner stoppage. Athlete safety is paramount.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-44 w-44 md:h-52 md:w-52" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <text x="100" y="92" textAnchor="middle" fill="#C1121F" fontSize="32" fontWeight="bold">
          KO
        </text>
        <text x="100" y="118" textAnchor="middle" fill="#F5F5F5" fontSize="9" letterSpacing="1">
          IMMEDIATE STOP
        </text>
      </svg>
    ),
  },
  {
    id: "reset",
    title: "Ground Reset",
    description:
      "Ground fighting is NOT part of KOTC. If both athletes go to the ground, the referee immediately resets fighters standing in the center.",
    svg: (
      <svg viewBox="0 0 200 200" className="h-44 w-44 md:h-52 md:w-52" aria-hidden>
        <circle cx="100" cy="100" r="70" fill="none" stroke="#F5F5F5" strokeWidth="2" />
        <line x1="60" y1="130" x2="140" y2="130" stroke="#C1121F" strokeWidth="2" strokeDasharray="4 4" />
        <text x="100" y="150" textAnchor="middle" fill="#C1121F" fontSize="8" letterSpacing="1">
          NO GROUND FIGHTING
        </text>
        <circle cx="100" cy="80" r="8" fill="#D4AF37" />
        <circle cx="85" cy="95" r="8" fill="#F5F5F5" />
        <circle cx="115" cy="95" r="8" fill="#F5F5F5" />
        <text x="100" y="65" textAnchor="middle" fill="#D4AF37" fontSize="8" letterSpacing="1">
          RESET
        </text>
      </svg>
    ),
  },
];

const progression = [
  { step: "01", title: "Push Out", desc: "Force opponent beyond the boundary" },
  { step: "02", title: "Round Ends", desc: "Score updates instantly — no judges" },
  { step: "03", title: "Reset", desc: "Return to center for the next round" },
  { step: "04", title: "Win Match", desc: "First to 2 (or 4) rounds wins" },
];

const legalTechniques = [
  "Punches", "Boxing", "Kicks", "Knees", "Clinch", "Dirty Boxing", "Wrestling",
  "Greco Wrestling", "Freestyle Wrestling", "Sambo", "Judo Throws", "Trips",
  "Sweeps", "Pushes", "Body Locks", "Hip Throws", "Foot Sweeps", "Suplexes",
];
const illegalTechniques = [
  "Ground and Pound", "Submissions", "Guard", "Mount", "Strikes on grounded opponent",
];

export function RulesContent() {
  const reduce = useReducedMotion();

  return (
    <>
      <PageHero
        title="The Rules"
        subtitle="One circle. One rule. Control the arena or lose the fight."
      />

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {rules.map((rule, i) => (
              <motion.div
                key={rule.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="panel panel-static flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left md:p-10"
              >
                <div className="shrink-0">{rule.svg}</div>
                <div>
                  <h2 className="font-display text-2xl tracking-[0.15em] text-foreground md:text-3xl">
                    {rule.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{rule.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-4 text-center font-display text-4xl tracking-[0.15em] md:text-5xl">
            Match Progression
          </h2>
          <p className="mb-14 text-center text-sm text-muted-foreground">
            No judges. No decisions. No points. Only the circle.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {progression.map((p, i) => (
              <motion.div
                key={p.step}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative border border-border bg-background p-6"
              >
                <p className="font-display text-4xl text-gold/30">{p.step}</p>
                <h3 className="mt-3 font-display text-xl tracking-[0.12em] text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                {i < progression.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-gold lg:block">
                    →
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-12 text-center font-display text-4xl tracking-[0.15em] md:text-5xl">
            Match Format
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-border bg-background p-8 md:p-10">
              <h3 className="font-display text-2xl tracking-[0.15em] text-gold">Standard Match</h3>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3"><span className="text-gold">◆</span> 3 Rounds × 3 Minutes</li>
                <li className="flex gap-3"><span className="text-gold">◆</span> 60 Second Rest Between Rounds</li>
                <li className="flex gap-3"><span className="text-gold">◆</span> First to Win 2 Rounds Wins</li>
              </ul>
            </div>
            <div className="border border-gold/35 bg-background p-8 md:p-10">
              <h3 className="font-display text-2xl tracking-[0.15em] text-gold">Championship Match</h3>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3"><span className="text-gold">◆</span> 6 Rounds × 3 Minutes</li>
                <li className="flex gap-3"><span className="text-gold">◆</span> 60 Second Rest Between Rounds</li>
                <li className="flex gap-3"><span className="text-gold">◆</span> First to Win 4 Rounds Wins</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl tracking-[0.15em] text-foreground md:text-4xl">
                Legal Techniques
              </h2>
              <div className="mt-8 flex flex-wrap gap-2">
                {legalTechniques.map((t) => (
                  <span
                    key={t}
                    className="border border-border bg-surface px-3 py-2 text-[11px] uppercase tracking-[0.15em] text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-3xl tracking-[0.15em] text-red md:text-4xl">
                Not Allowed
              </h2>
              <div className="mt-8 flex flex-wrap gap-2">
                {illegalTechniques.map((t) => (
                  <span
                    key={t}
                    className="border border-red/30 bg-red/5 px-3 py-2 text-[11px] uppercase tracking-[0.15em] text-red"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted-foreground">
                No judges. No decisions. No points. Only control the circle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
