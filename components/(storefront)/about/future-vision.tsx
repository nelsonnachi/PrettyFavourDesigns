"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function FutureVision() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim() || status === "loading") return;

    setStatus("loading");

    // TODO: Replace with your actual newsletter subscription request.
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 600);
  }

  return (
    <section className="bg-[#211b17] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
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
            className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e85d22]"
          >
            The future
          </motion.p>

          <motion.h2
            variants={reveal}
            className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
          >
            We are building a brand
            <br />
            made to go further.
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/65 sm:text-base"
          >
            From a simple need that turned into a passio, our vision is to build
            a modern African brand, an everyday aesthetics — one that creates
            products people are proud to own, carry, gift, and keep. From one
            handmade bag to a growing brand - SHOPFD.
          </motion.p>

          <motion.p
            variants={reveal}
            className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65 sm:text-base"
          >
            As we grow, we will continue to explore new collections, better
            materials, stronger experiences, and new ways to bring our products
            to more people.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-20 border-t border-white/10 pt-10 sm:mt-24 sm:pt-12 lg:mt-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.15,
              },
            },
          }}
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <motion.div variants={reveal} className="max-w-[460px]">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#e85d22] sm:text-[10px] sm:tracking-[0.3em]">
                SHOPPFD
              </p>

              <h3 className="mt-2 font-serif text-[28px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[32px] lg:text-[36px]">
                Join our journey.
              </h3>

              <p className="mt-4 text-[12px] leading-[1.8] text-white/60 sm:text-[13px]">
                Be the first to know about new collections, exclusive offers,
                and the stories behind what we create.
              </p>
            </motion.div>

            <motion.form
              variants={reveal}
              onSubmit={handleSubmit}
              noValidate
              className="w-full max-w-[520px]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <motion.input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);

                    if (status === "success" || status === "error") {
                      setStatus("idle");
                    }
                  }}
                  placeholder="Enter your email address"
                  whileFocus={
                    shouldReduceMotion
                      ? undefined
                      : { borderColor: "#e85d22" }
                  }
                  transition={{ duration: 0.2 }}
                  className="h-14 w-full border border-white/15 bg-white px-4 text-[12px] text-black outline-none transition-colors duration-200 placeholder:text-black/45 focus:border-[#e85d22] sm:text-[13px]"
                />

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={
                    shouldReduceMotion || status === "loading"
                      ? undefined
                      : { y: -2 }
                  }
                  whileTap={
                    shouldReduceMotion || status === "loading"
                      ? undefined
                      : { scale: 0.97 }
                  }
                  transition={{ duration: 0.2 }}
                  className="group inline-flex h-14 shrink-0 items-center justify-center gap-2 bg-[#e85d22] px-7 text-[9px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-white hover:text-[#211b17] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[10px]"
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}

                  <motion.span
                    animate={{
                      x: status === "loading" ? 0 : 0,
                    }}
                    className="inline-flex"
                  >
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </motion.span>
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.p
                    key="success"
                    role="status"
                    initial={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 8,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : -5,
                    }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 text-[11px] text-[#e85d22]"
                  >
                    Thanks for subscribing — welcome to the journey.
                  </motion.p>
                )}

                {status === "error" && (
                  <motion.p
                    key="error"
                    role="alert"
                    initial={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 8,
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 text-[11px] text-red-300"
                  >
                    Something went wrong. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}