
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowRight } from "lucide-react";

import { useSubscribeToNewsletter } from "@/lib/query/newsletter/newsletter-mutations";

export function JoinOurJourney() {
  const [email, setEmail] = useState("");

  const shouldReduceMotion = useReducedMotion();
  const subscribeMutation = useSubscribeToNewsletter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || subscribeMutation.isPending) {
      return;
    }

    subscribeMutation.mutate(trimmedEmail, {
      onSuccess: () => {
        setEmail("");
      },
    });
  }

  const isLoading = subscribeMutation.isPending;
  const isSuccess = subscribeMutation.isSuccess;
  const isError = subscribeMutation.isError;

  const entranceTransition = {
    duration: shouldReduceMotion ? 0 : 0.6,
    ease: "easeOut" as const,
  };

  return (
    <section
      aria-labelledby="join-journey-heading"
      className="border-t border-[#e85d22]/30 bg-[#e85d22]"
    >
      <div className="mx-auto flex max-w-360 flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-14">
        {/* COPY */}
        <motion.div
          className="max-w-[460px]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={
            shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.4 }}
          transition={entranceTransition}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.25em]">
            SHOPPFD
          </p>

          <h2
            id="join-journey-heading"
            className="mt-2 font-serif text-[30px] font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-[40px]"
          >
            Join Our Journey
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-white sm:text-[15px] lg:text-base">
            Be the first to know about new collections, exclusive offers and
            behind-the-scenes stories.
          </p>
        </motion.div>

        {/* SUBSCRIBE FORM */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-[480px] flex-col gap-3 sm:flex-row lg:w-auto"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={
            shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            ...entranceTransition,
            delay: shouldReduceMotion ? 0 : 0.12,
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>

          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            disabled={isLoading}
            className="min-h-12 w-full min-w-0 border border-[#faf7f1]/30 bg-white px-4 py-3 text-base text-black outline-none transition-colors duration-200 placeholder:text-[#756a60] focus:border-black disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[240px] sm:text-sm lg:min-w-[270px]"
          />

          <motion.button
            type="submit"
            disabled={isLoading || !email.trim()}
            whileHover={
              shouldReduceMotion || isLoading || !email.trim()
                ? undefined
                : { scale: 1.02 }
            }
            whileTap={
              shouldReduceMotion || isLoading || !email.trim()
                ? undefined
                : { scale: 0.98 }
            }
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60 sm:text-[13px]"
          >
            <span>{isLoading ? "Subscribing..." : "Subscribe"}</span>

            <motion.span
              className="inline-flex"
              whileHover={shouldReduceMotion ? undefined : { x: 3 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ArrowRight className="size-4" strokeWidth={1.8} />
            </motion.span>
          </motion.button>
        </motion.form>
      </div>

      {/* SUCCESS AND ERROR MESSAGES */}
      <AnimatePresence mode="wait" initial={false}>
        {isSuccess && (
          <motion.p
            key="newsletter-success"
            role="status"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeOut" }}
            className="px-4 pb-6 text-sm leading-relaxed text-white sm:px-6 lg:px-10"
          >
            Thanks for subscribing — welcome to the journey.
          </motion.p>
        )}

        {isError && (
          <motion.p
            key="newsletter-error"
            role="alert"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeOut" }}
            className="px-4 pb-6 text-sm leading-relaxed text-white sm:px-6 lg:px-10"
          >
            We could not subscribe you right now. Please try again.
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
