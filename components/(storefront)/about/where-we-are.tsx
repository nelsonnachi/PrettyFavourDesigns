"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export function WhereWeAre() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <motion.div
          className="relative min-h-[480px] overflow-hidden lg:min-h-[620px]"
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            scale: shouldReduceMotion ? 1 : 1.03,
          }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            ease: "easeOut",
          }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: shouldReduceMotion ? 1 : 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.4,
              ease: "easeOut",
            }}
          >
            <Image
              src="/images/products/brownxyz.png"
              alt="Our brand"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <div className="flex items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-20">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.14,
                },
              },
            }}
          >
            <motion.p
              variants={reveal}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
            >
              Where we are today
            </motion.p>

            <motion.h2
              variants={reveal}
              className="mt-5 font-serif text-4xl leading-tight tracking-[-0.03em] text-[#211b17] sm:text-5xl"
            >
              From a small idea to a growing community.
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 text-sm leading-8 text-[#756a60] sm:text-base"
            >
              Today, our brand continues to grow from our roots in Nigeria,
              connecting with customers who appreciate thoughtful products,
              dependable quality, and effortless style.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-5 text-sm leading-8 text-[#756a60] sm:text-base"
            >
              We are proud of where we started, but we are even more excited
              about where we are going. Every customer, every order, and every
              piece that leaves our hands becomes part of that journey.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}