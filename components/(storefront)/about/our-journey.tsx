"use client";

import { motion, useReducedMotion } from "motion/react";

const journey = [
  {
    year: "The beginning",
    title: "An idea becomes a brand",
    description:
      "SHOPPFD was born from a simple need that turned into a passion. I needed a bag i couldn't afford, so i decided to create one myself.",
  },
  {
    year: "The first collection",
    title: "Finding our identity",
    description:
      "With a thought saying, 'Why not try making one yourself?. i created my first bad from scratch - and to my surprise it came out beautiful and our identity was born.'",
  },
  {
    year: "Today",
    title: "Growing with our community",
    description:
      "What started small continues to grow through the people who shop with us, recommend us, and make our products part of their everyday lives.",
  },
  {
    year: "What comes next",
    title: "Building something bigger",
    description:
      "We are continuing to expand our collection, improve the experience around it, and build a brand that can grow with the people who believe in it.",
  },
];

export function OurJourney() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Our journey
          </motion.p>

          <div className="max-w-4xl">
            {journey.map((item, index) => (
              <motion.div
                key={item.year}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: shouldReduceMotion ? 0 : 0.1,
                    },
                  },
                }}
                className="grid gap-5 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-10"
              >
                <motion.p
                  variants={reveal}
                  className="text-xs font-semibold uppercase tracking-[0.15em] text-[#e85d22]"
                >
                  {item.year}
                </motion.p>

                <div>
                  <motion.h3
                    variants={reveal}
                    className="font-serif text-2xl text-[#211b17] sm:text-3xl"
                  >
                    {item.title}
                  </motion.h3>

                  <motion.p
                    variants={reveal}
                    className="mt-3 max-w-2xl text-sm leading-7 text-[#756a60] sm:text-base sm:leading-8"
                  >
                    {item.description}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}