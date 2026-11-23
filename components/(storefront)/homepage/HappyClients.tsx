"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const testimonials = [
  {
    id: 1,
    name: "Mrs Eberechi",
    location: "Abuja, Nigeria",
    rating: 5,
    quote:
      "I started with a lunch bag for my kids... Now I am hooked. The quality of the handbags, my backpack and the kids school bag is unmatched. The hand work and detailing are solid. I will always come back.",
  },
  {
    id: 2,
    name: "Sophia Naza",
    location: "Abuja, Nigeria",
    rating: 5,
    quote:
      "I got my bag. I love the design and the quality looks strong as well. Thank you so much Shoppfd for my bag, I really like it.",
  },
  {
    id: 3,
    name: "Chidinma Eze",
    location: "Port Harcourt, Nigeria",
    rating: 4,
    quote:
      "If you would still remember the bag i got from you some time ago. It's really lovely. And i'm still using it. Funny how you actually told me the bag would last me for a long time. And it eventually did. It's very strong",
  },
];

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export function HappyClients() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="happy-clients-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-360 px-5 py-12 sm:px-8 sm:py-14 md:py-16 lg:px-10 lg:py-18">
        {/* Section header */}
        <motion.div
          className="mb-7 sm:mb-8 lg:mb-9"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={
            shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h2
            id="happy-clients-heading"
            className="font-serif text-[34px] font-medium leading-none tracking-[-0.025em] text-[#211b17] sm:text-[38px] lg:text-[42px]"
          >
            Happy Clients
          </h2>

          <p className="mt-3 max-w-[470px] text-[12px] leading-[1.7] text-[#756a60] sm:text-[13px]">
            Real words from people carrying a SHOPPFD bag every day.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.15 }}
        >
          {testimonials.map((testimonial) => (
            <motion.figure
              key={testimonial.id}
              variants={shouldReduceMotion ? undefined : itemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -5,
                      transition: {
                        duration: 0.25,
                        ease: "easeOut",
                      },
                    }
              }
              className="flex flex-col border border-border bg-card px-6 py-7"
            >
              {/* Rating */}
              <div
                className="flex items-center gap-0.5"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className={
                      index < testimonial.rating
                        ? "size-3.5 fill-accent text-accent"
                        : "size-3.5 fill-transparent text-border"
                    }
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              {/* Testimonial */}
              <blockquote className="mt-4 flex-1 text-[13px] leading-[1.7] text-card-foreground">
                "{testimonial.quote}"
              </blockquote>

              {/* Client */}
              <figcaption className="mt-6 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary"
                >
                  <span className="text-[11px] font-semibold tracking-wide text-foreground">
                    {getInitials(testimonial.name)}
                  </span>
                </div>

                <div>
                  <p className="text-[12px] font-semibold text-card-foreground">
                    {testimonial.name}
                  </p>

                  <p className="text-[11px] text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}