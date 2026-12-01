"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { trayectoria, type Milestone } from "@/config/siteConfig";

function MilestoneCard({ milestone }: { milestone: Milestone }) {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const image = milestone.images[active];
  const hasGallery = milestone.images.length > 1;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft transition-colors duration-300 hover:border-gold/40">
      <div
        className={clsx(
          "relative w-full overflow-hidden",
          milestone.wide ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3] lg:aspect-[4/5]",
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={image.src}
            className="absolute inset-0"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={milestone.wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              style={{ objectPosition: image.position ?? "50% 50%" }}
            />
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent"
        />

        {hasGallery && (
          <div className="absolute bottom-4 left-4 flex gap-2">
            {milestone.images.map((thumb, i) => (
              <button
                key={thumb.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver foto ${i + 1} de ${milestone.images.length}: ${thumb.alt}`}
                aria-pressed={i === active}
                className={clsx(
                  "relative h-11 w-11 overflow-hidden rounded-lg border-2 transition-all duration-300 sm:h-12 sm:w-12",
                  i === active ? "border-gold" : "border-paper/30 opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                  style={{ objectPosition: thumb.position ?? "50% 50%" }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
        <p className="text-[11px] font-medium tracking-[0.2em] text-gold uppercase">{milestone.tag}</p>
        <h3 className="font-display text-2xl font-medium leading-snug text-paper">{milestone.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{milestone.body}</p>
      </div>
    </article>
  );
}

export default function Trayectoria() {
  const { interview } = trayectoria;

  return (
    <section
      id="trayectoria"
      className="relative scroll-mt-24 overflow-hidden bg-ink-soft px-6 py-28 sm:px-10 sm:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.3em] text-gold uppercase">{trayectoria.eyebrow}</p>
        </Reveal>
        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={0.08}>
            <h2 className="font-display text-balance text-4xl font-medium leading-tight text-paper sm:text-5xl">
              {trayectoria.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-lg leading-relaxed text-muted lg:pt-2">{trayectoria.body}</p>
          </Reveal>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {trayectoria.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.06 * i} className="bg-ink-soft">
              <div className="flex h-full flex-col gap-2 p-7">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-5xl font-medium text-gold-bright">{stat.value}</dd>
                <dd className="text-sm leading-relaxed text-muted">{stat.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={0.05}>
          <article className="mt-6 overflow-hidden rounded-2xl border border-line bg-ink">
            <div className="relative">
              <div className="relative aspect-[1628/740] w-full">
                <Image
                  src={interview.image.src}
                  alt={interview.image.alt}
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  className="object-cover"
                />
              </div>
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/80 px-3 py-1.5 text-[11px] font-medium tracking-[0.15em] text-paper uppercase backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-crimson" aria-hidden="true" />
                Entrevista en línea
              </span>
            </div>
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col gap-4">
                <p className="text-[11px] font-medium tracking-[0.2em] text-gold uppercase">{interview.tag}</p>
                <h3 className="font-display text-balance text-3xl font-medium leading-snug text-paper">
                  {interview.title}
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-sm leading-relaxed text-muted">{interview.body}</p>
                <ul className="flex flex-wrap gap-2" aria-label="Temas de la entrevista">
                  {interview.topics.map((topic) => (
                    <li key={topic} className="rounded-full border border-line px-3 py-1 text-xs text-paper/80">
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="text-xs tracking-wide text-muted">{interview.meta}</p>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {trayectoria.milestones.map((milestone, i) => (
            <Reveal
              key={milestone.title}
              delay={0.04 * (i % 3)}
              className={milestone.wide ? "lg:col-span-2" : undefined}
            >
              <MilestoneCard milestone={milestone} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
