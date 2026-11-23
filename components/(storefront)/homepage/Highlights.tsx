
"use client";

import {
  Leaf,
  HandHeart,
  Truck,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type Highlight = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const highlights: Highlight[] = [
  {
    title: "Premium Materials",
    description: "Only the best, for lasting.",
    icon: Leaf,
  },
  {
    title: "Handcrafted",
    description: "By skilled artisans.",
    icon: HandHeart,
  },
  {
    title: "Fast & Reliable Delivery",
    description: "Across Nigeria.",
    icon: Truck,
  },
  {
    title: "Made with Love",
    description: "You deserve it.",
    icon: Heart,
  },
];

export function Highlights() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      aria-label="SHOPPFD benefits"
      className="border-b border-[#e6ddd1] bg-[#fffdf9]"
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-10">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className={[
                  "flex min-w-0 items-center gap-2.5 py-4",
                  "sm:gap-3 sm:py-5",
                  "lg:justify-center lg:gap-3.5 lg:py-6",
                  "lg:border-r lg:border-[#e6ddd1]",
                  index === 0
                    ? "border-r border-b border-[#e6ddd1] lg:border-b-0"
                    : "",
                  index === 1
                    ? "border-b border-[#e6ddd1] lg:border-b-0"
                    : "",
                  index === 2
                    ? "border-r border-[#e6ddd1]"
                    : "",
                ].join(" ")}
              >
                {/* ICON */}
                <motion.div
                  className="flex size-8 shrink-0 items-center justify-center sm:size-9 lg:size-10"
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -2, rotate: -5 }
                  }
                  transition={{
                    duration: 0.25,
                    ease: "easeOut",
                  }}
                >
                  <Icon
                    className="size-5 text-[#211b17] sm:size-[21px] lg:size-[22px]"
                    strokeWidth={1.5}
                  />
                </motion.div>

                {/* TEXT */}
                <div className="min-w-0">
                  <h3 className="font-sans text-[12px] font-semibold leading-snug tracking-[0.01em] text-[#211b17] sm:text-[13px] lg:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-relaxed text-[#756a60] sm:text-xs">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
