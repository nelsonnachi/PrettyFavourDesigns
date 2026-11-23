"use client";

import { motion, useReducedMotion } from "motion/react";

export function BrandStory() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,760px)] lg:gap-20">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Where it began
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.12,
                },
              },
            }}
          >
            <motion.h2
              variants={reveal}
              className="font-serif text-4xl leading-tight tracking-[-0.03em] text-[#211b17] sm:text-5xl"
            >
              It started with a simple need and a little curiosity.
            </motion.h2>

            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: shouldReduceMotion ? 0 : 0.12,
                  },
                },
              }}
              className="mt-8 space-y-6 text-sm leading-8 text-[#756a60] sm:text-base"
            >
              <motion.p variants={reveal}>
                I needed a bag, but I couldn't afford the one I wanted. So I
                thought, "Why not try making one myself?." With no idea that it
                would grow into a business, I created my first bag from scratch
                - and to my surprise, it came out beautifully.
              </motion.p>

              <motion.p variants={reveal}>
                People around me loved it. They started asking if I could make
                one for them too, and what began as a simple attempt soon
                became something much bigger.
              </motion.p>

              <motion.p variants={reveal}>
                As the demand grew, I knew I needed to improve my skills and
                take my craft more seriously. I invested in learning, upgraded
                my skill and continued exploring new designs and tenchniques.
                That simple decision to make a bag for myself became the
                beginning of PrettyFavourDesigns which subletted into what's
                known today as SHOPPFD.
              </motion.p>

              <motion.p variants={reveal}>
                Today, SHOPPFD is a proudly growing brand creating beautiful,
                stylish and thoughtfully crafted bags for different needs and
                occasions. What started with <strong>"Let me try"</strong> has
                grown into a passion for crafting pieces that people are happy
                to carry.
              </motion.p>

              <motion.p
                variants={reveal}
                className="font-semibold tracking-wide text-[#211b17]"
              >
                AND THIS IS JUST THE BEGINNING
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}