"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { useCreateContactMessage } from "@/lib/query/contact-messages/contact-message-queries";

export function GetInTouch() {
  const shouldReduceMotion = useReducedMotion();

  // ==========================================================
  // CONTACT FORM STATE
  // ==========================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // ==========================================================
  // CONTACT MESSAGE MUTATION
  // ==========================================================

  const createContactMessage = useCreateContactMessage();

  // ==========================================================
  // ANIMATION VARIANTS
  // ==========================================================

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut" as const,
      },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  // ==========================================================
  // HANDLE INPUT CHANGES
  // ==========================================================

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (createContactMessage.isError || createContactMessage.isSuccess) {
      createContactMessage.reset();
    }
  }

  // ==========================================================
  // HANDLE FORM SUBMISSION
  // ==========================================================

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (createContactMessage.isPending) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    createContactMessage.mutate(
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        subject: formData.subject.trim() || undefined,
        message: formData.message.trim(),
      },
      {
        onSuccess: () => {
          setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
          });
        },
      },
    );
  }

  return (
    <main className="bg-background text-[#211b17]">
      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="relative min-h-[520px] overflow-hidden bg-[#211b17]">
        {/* Background image */}

        <motion.div
          className="absolute inset-0"
          initial={{
            scale: shouldReduceMotion ? 1 : 1.06,
            opacity: shouldReduceMotion ? 1 : 0.7,
          }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.4,
            ease: "easeOut",
          }}
        >
          <Image
            src="/images/banners/getintouch.png"
            alt="Shoppfd"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Warm dark overlay */}

        <div className="absolute inset-0 bg-[#211b17]/30" />

        {/* Gradient overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#211b17]/85 via-[#211b17]/55 to-[#211b17]/30" />

        {/* Hero content */}

        <div className="relative mx-auto flex min-h-[520px] max-w-[1440px] items-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <motion.div
            className="max-w-4xl text-white"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.p
              variants={reveal}
              className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e85d22]"
            >
              Get in touch
            </motion.p>

            <motion.h1
              variants={reveal}
              className="mt-5 max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl"
            >
              Let&apos;s start a
              <br />
              conversation.
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
            >
              Whether you have a question about a product, need help with an
              order, or simply want to say hello, we&apos;d love to hear from
              you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ======================================================
          CONTACT CONTENT
      ====================================================== */}

      <section>
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            {/* =================================================
                CONTACT INFORMATION
            ================================================= */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
            >
              <motion.p
                variants={reveal}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-accent"
              >
                Contact us
              </motion.p>

              <motion.h2
                variants={reveal}
                className="mt-5 max-w-md font-serif text-4xl leading-[1] tracking-[-0.03em] sm:text-5xl"
              >
                We&apos;re here to help.
              </motion.h2>

              <motion.p
                variants={reveal}
                className="mt-6 max-w-md text-sm leading-7 text-[#756a60] sm:text-base sm:leading-8"
              >
                Our team is always happy to help with questions about our
                products, orders, deliveries, or anything else you&apos;d like
                to know about Shoppfd.
              </motion.p>

              {/* Contact details */}

              <motion.div
                variants={reveal}
                className="mt-10 border-t border-border"
              >
                {/* EMAIL */}

                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-5 border-b border-border py-6"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-border">
                    <Mail className="size-4" strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#756a60]">
                      Email
                    </p>

                    <a
                      href="mailto:hello@shoppfd.com"
                      className="mt-2 block text-sm font-medium text-[#211b17] transition-colors hover:text-accent"
                    >
                      prettyfavourdesigns@gmail.com
                    </a>
                  </div>
                </motion.div>

                {/* PHONE */}

                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-5 border-b border-border py-6"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-border">
                    <Phone className="size-4" strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#756a60]">
                      Phone
                    </p>

                    <div className="mt-2 space-y-2 text-sm font-medium text-[#211b17]">
                      <a
                        href="tel:+2349056066289"
                        className="block transition-colors hover:text-accent"
                      >
                        +234 905 6066 289
                      </a>

                      <a
                        href="tel:+2349116310494"
                        className="block transition-colors hover:text-accent"
                      >
                        +234 911 6310 494
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* WHATSAPP */}

                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-5 border-b border-border py-6"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-border">
                    <Phone className="size-4" strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#756a60]">
                      WhatsApp
                    </p>

                    <a
                      href="https://wa.me/2348178468956"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-sm font-medium text-[#211b17] transition-colors hover:text-accent"
                    >
                      +234 817 8468 956
                    </a>
                  </div>
                </motion.div>

                {/* LOCATION */}

                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-5 py-6"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-border">
                    <MapPin className="size-4" strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#756a60]">
                      Based in
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#211b17]">
                      Nigeria
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* RESPONSE NOTE */}

              <motion.div
                variants={reveal}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.25 }}
                className="mt-8 bg-[#f3eee8] p-6 sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#211b17]">
                  We&apos;ll get back to you
                </p>

                <p className="mt-3 text-sm leading-7 text-[#756a60]">
                  Send us a message and our team will get back to you as soon
                  as possible.
                </p>
              </motion.div>
            </motion.div>

            {/* =================================================
                CONTACT FORM
            ================================================= */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              <motion.div variants={reveal} className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Send a message
                </p>

                <h2 className="mt-4 font-serif text-3xl tracking-[-0.03em] sm:text-4xl">
                  How can we help?
                </h2>
              </motion.div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* NAME + EMAIL */}

                <motion.div
                  variants={reveal}
                  className="grid gap-6 sm:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#211b17]"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="mt-3 h-14 w-full border border-border bg-transparent px-4 text-sm text-[#211b17] outline-none transition-colors placeholder:text-[#9a9087] focus:border-[#211b17]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#211b17]"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-3 h-14 w-full border border-border bg-transparent px-4 text-sm text-[#211b17] outline-none transition-colors placeholder:text-[#9a9087] focus:border-[#211b17]"
                    />
                  </div>
                </motion.div>

                {/* PHONE + SUBJECT */}

                <motion.div
                  variants={reveal}
                  className="grid gap-6 sm:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="phone"
                      className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#211b17]"
                    >
                      Phone
                      <span className="ml-1 font-normal text-[#9a9087]">
                        Optional
                      </span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+234..."
                      className="mt-3 h-14 w-full border border-border bg-transparent px-4 text-sm text-[#211b17] outline-none transition-colors placeholder:text-[#9a9087] focus:border-[#211b17]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#211b17]"
                    >
                      Subject
                      <span className="ml-1 font-normal text-[#9a9087]">
                        Optional
                      </span>
                    </label>

                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      className="mt-3 h-14 w-full border border-border bg-transparent px-4 text-sm text-[#211b17] outline-none transition-colors placeholder:text-[#9a9087] focus:border-[#211b17]"
                    />
                  </div>
                </motion.div>

                {/* MESSAGE */}

                <motion.div variants={reveal}>
                  <label
                    htmlFor="message"
                    className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#211b17]"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={5000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    rows={8}
                    className="mt-3 w-full resize-none border border-border bg-transparent px-4 py-4 text-sm leading-7 text-[#211b17] outline-none transition-colors placeholder:text-[#9a9087] focus:border-[#211b17]"
                  />

                  <div className="mt-2 flex justify-end">
                    <span className="text-[10px] text-[#9a9087]">
                      {formData.message.length}/5000
                    </span>
                  </div>
                </motion.div>

                {/* ERROR + SUCCESS FEEDBACK */}

                <AnimatePresence mode="wait">
                  {createContactMessage.isError && (
                    <motion.div
                      key="contact-error"
                      initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 8,
                      }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -5 }}
                      transition={{ duration: 0.25 }}
                      role="alert"
                      className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {createContactMessage.error instanceof Error
                        ? createContactMessage.error.message
                        : "Something went wrong. Please try again."}
                    </motion.div>
                  )}

                  {createContactMessage.isSuccess && (
                    <motion.div
                      key="contact-success"
                      initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 8,
                      }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -5 }}
                      transition={{ duration: 0.3 }}
                      role="status"
                      className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                    >
                      Thank you for reaching out. Your message has been
                      received.
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* SUBMIT */}

                <motion.button
                  type="submit"
                  disabled={createContactMessage.isPending}
                  whileHover={
                    shouldReduceMotion || createContactMessage.isPending
                      ? undefined
                      : { y: -2 }
                  }
                  whileTap={
                    shouldReduceMotion || createContactMessage.isPending
                      ? undefined
                      : { scale: 0.99 }
                  }
                  transition={{ duration: 0.2 }}
                  className="group flex h-14 w-full items-center justify-center gap-3 bg-[#211b17] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#e85d22] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {createContactMessage.isPending
                      ? "Sending..."
                      : "Send message"}
                  </span>

                  <motion.span
                    animate={{
                      x:
                        createContactMessage.isPending || shouldReduceMotion
                          ? 0
                          : undefined,
                    }}
                    className="inline-flex"
                  >
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </motion.span>
                </motion.button>

                <motion.p
                  variants={reveal}
                  className="text-center text-[10px] leading-5 text-[#9a9087]"
                >
                  By submitting this form, you agree to allow Shoppfd to
                  contact you regarding your enquiry.
                </motion.p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ======================================================
          BRAND CLOSING SECTION
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#211b17] text-white">
        {/* Background image */}

        <motion.div
          className="absolute inset-0"
          initial={{
            scale: shouldReduceMotion ? 1 : 1.04,
          }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.2,
            ease: "easeOut",
          }}
        >
          <Image
            src="/images/banners/thankyouimage.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
        </motion.div>

        {/* Dark overlay */}

        <div className="absolute inset-0 bg-[#211b17]/75" />

        {/* Content */}

        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={reveal}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e85d22]">
                Shoppfd
              </p>
            </motion.div>

            <motion.div
              className="max-w-4xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
            >
              <motion.h2
                variants={reveal}
                className="font-serif text-4xl leading-[1] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
              >
                Good products start with
                <br className="hidden sm:block" />
                good conversations.
              </motion.h2>

              <motion.p
                variants={reveal}
                className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
              >
                We believe building a great brand is about listening, learning,
                and creating things that genuinely make people&apos;s everyday
                lives better.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}