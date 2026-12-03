import Link from "next/link";
import type { ReactNode } from "react";

type CustomerCareSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type FAQItem = {
  question: string;
  answer: string;
};

export function CustomerCarePage({
  eyebrow = "Customer care",
  title,
  intro,
  sections = [],
  children,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  sections?: CustomerCareSection[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[#e6ddd1] bg-[#faf7f1]">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <header className="max-w-3xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e85d22]">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-[-0.03em] text-[#211b17] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-7 text-[#756a60] sm:text-lg sm:leading-8">
            {intro}
          </p>
        </header>

        {sections.length > 0 && (
          <div className="mt-10 space-y-4 sm:mt-12">
            {sections.map((section) => (
              <section
                key={section.title}
                className="border border-[#e6ddd1] bg-[#fffdf9] p-5 sm:p-7"
              >
                <h2 className="font-serif text-xl font-medium text-[#211b17] sm:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-[#756a60] sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        )}

        {children}

        <div className="mt-8 flex flex-col gap-4 border border-[#211b17] bg-[#211b17] p-5 text-[#faf7f1] sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h2 className="font-serif text-xl">Need a hand?</h2>
            <p className="mt-2 text-sm leading-6 text-[#c9beb4]">
              Include your order number so our team can help you faster.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center border border-white/30 px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#e85d22] hover:bg-[#e85d22]"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FrequentlyAskedQuestions({
  items,
}: {
  items: FAQItem[];
}) {
  return (
    <section className="mt-10 space-y-3 sm:mt-12">
      {items.map((item) => (
        <details
          key={item.question}
          className="group border border-[#e6ddd1] bg-[#fffdf9] p-5 sm:p-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-medium text-[#211b17] marker:hidden sm:text-xl">
            {item.question}
            <span
              aria-hidden="true"
              className="text-xl text-[#e85d22] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#756a60] sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </section>
  );
}
