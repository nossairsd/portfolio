"use client";

import { ArrowUpRight, LayoutDashboard, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { ButtonLink } from "@/components/ui/button";
import { ToolIcon } from "../process/tools";

export type ClientStoreLabels = {
  eyebrow: string;
  year: string;
  live: string;
  name: string;
  tagline: string;
  summary: string;
  storefrontTitle: string;
  storefront: string[];
  dashboardTitle: string;
  dashboard: string[];
  stackLabel: string;
  stack: string[];
  visit: string;
  domain: string;
  note: string;
};

/** What was delivered, on one side of the shop or the other. */
function Side({ icon: Icon, title, items }: { icon: typeof ShoppingBag; title: string; items: string[] }) {
  return (
    <div className="min-w-0">
      <p className="flex items-center gap-2 text-[0.9375rem] font-semibold tracking-[-0.01em] text-fg">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
          <Icon aria-hidden className="size-4" strokeWidth={1.8} />
        </span>
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
            <span aria-hidden className="mt-[0.5em] size-1 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The shop built for a client: the storefront people buy from, and the back
 * office the brand runs it with. The storefront is shown as it is in
 * production; the back office holds the brand's real orders, so it is
 * described rather than pictured.
 */
export function ClientStore({ url, labels }: { url: string; labels: ClientStoreLabels }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 26, reduce ? 0 : -26]);

  return (
    <div className="container-page pb-20 pt-4 md:pb-24">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <FadeIn>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
              <span className="h-px w-6 bg-primary" />
              {labels.eyebrow}
              <span className="text-subtle">/</span>
              {labels.year}
              <span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-success">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
                  <span className="relative size-1.5 rounded-full bg-success" />
                </span>
                {labels.live}
              </span>
            </p>
            <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.04em]">{labels.name}</h3>
            <p className="mt-1.5 text-lg text-fg-2">{labels.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{labels.summary}</p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-7 grid gap-6 sm:grid-cols-2">
            <Side icon={ShoppingBag} title={labels.storefrontTitle} items={labels.storefront} />
            <Side icon={LayoutDashboard} title={labels.dashboardTitle} items={labels.dashboard} />
          </FadeIn>

          <FadeIn delay={0.16} className="mt-7">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-subtle">{labels.stackLabel}</p>
            <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
              {labels.stack.map((tech) => (
                <li key={tech} className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-fg-2">
                  <ToolIcon name={tech} className="size-4" />
                  {tech}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.22} className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink href={url} target="_blank" rel="noopener noreferrer">
              {labels.visit}
              <ArrowUpRight aria-hidden className="size-4" />
            </ButtonLink>
            <span className="text-sm text-subtle">{labels.note}</span>
          </FadeIn>
        </div>

        {/* The storefront, in a browser of its own. */}
        <FadeIn delay={0.08} className="lg:col-span-7">
          <motion.div ref={frame} style={{ y }} className="will-change-transform">
            <figure className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_0_0_1px_rgb(15_23_42/0.08),0_40px_80px_-50px_rgb(15_23_42/0.55)]">
              <figcaption className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span aria-hidden className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-fg/15" />
                  <span className="size-2 rounded-full bg-fg/15" />
                  <span className="size-2 rounded-full bg-fg/15" />
                </span>
                <span className="mx-auto rounded-full bg-bg-subtle px-3 py-1 font-mono text-[0.6875rem] text-subtle">{labels.domain}</span>
              </figcaption>
              <Image
                src="/images/projects/aureya-chic.jpg"
                alt={`${labels.name} — ${labels.tagline}`}
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </motion.div>
        </FadeIn>
      </div>
    </div>
  );
}
