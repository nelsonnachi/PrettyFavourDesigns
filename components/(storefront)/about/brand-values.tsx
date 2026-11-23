"use client";

import { motion, useReducedMotion } from "motion/react";

const values = [
  {
    number: "01",
    title: "Thoughtful design",
    description:
      "Every detail has a purpose. We believe beautiful design should also make everyday life easier.",
  },
  {
    number: "02",
    title: "Quality that lasts",
    description:
      "We look beyond the first impression and focus on products designed to remain useful, relevant, and dependable.",
  },
  {
    number: "03",
    title: "Everyday confidence",
    description:
      "The right piece should not compete with your life. It should complement it and make you feel ready for what comes next.",
  },
  {
    number: "04",
    title: "People first",
    description:
      "Our customers are at the centre of the brand. Every collection begins and ends with the people who use it.",
  },
];

export function BrandValues() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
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
    <section className="bg-[#f3eee8]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.12,
              },
            },
          }}
          className="max-w-2xl"
        >
          <motion.p
            variants={reveal}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            What we believe
          </motion.p>

          <motion.h2
            variants={reveal}
            className="mt-5 font-serif text-4xl leading-tight tracking-[-0.03em] text-[#211b17] sm:text-5xl"
          >
            Built around the things that matter.
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mt-6 text-sm leading-7 text-[#756a60] sm:text-base sm:leading-8"
          >
            Our values are more than words on a page. They shape the products we
            choose, the experience we create, and the relationship we build
            with our customers.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.14,
              },
            },
          }}
          className="mt-14 grid border-t border-[#211b17]/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((value) => (
            <motion.div
              key={value.number}
              variants={reveal}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="border-b border-[#211b17]/10 py-8 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <motion.span
                initial={{ opacity: 0.5 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xs font-medium text-[#e85d22]"
              >
                {value.number}
              </motion.span>

              <h3 className="mt-6 font-serif text-2xl text-[#211b17]">
                {value.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#756a60]">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}