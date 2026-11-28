import SectionHeading from "./primitives/SectionHeading";
import Reveal from "./primitives/Reveal";

/**
 * SeoContentSection — long-form keyword-rich editorial block (SEO + GEO).
 *
 * Renders an H2 + several paragraphs of body copy, with optional H3
 * subsections. Built for crawlers and LLMs: real text in the DOM, natural
 * keyword distribution, no hidden/collapsed content.
 *
 * Usage:
 *   <SeoContentSection
 *     eyebrow="Deep cleaning in Dubai"
 *     title="Deep cleaning services in Dubai, room by room"
 *     intro="Optional intro paragraph."
 *     subsections={[{ heading: "...", body: ["para1", "para2"] }]}
 *   />
 */
export default function SeoContentSection({
  eyebrow,
  title,
  intro,
  paragraphs = [],
  subsections = [],
  tone = "white",
  numeral,
  faqH2 = "Common questions",
  faqs = [],
  id,
}) {
  const hasFaq = faqs && faqs.length > 0;
  return (
    <section
      id={id}
      className={
        tone === "white" ? "bg-white text-ink" : "bg-paper text-ink"
      }
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className="container mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            paragraph={intro}
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        {subsections.length > 0 && (
          <div className="mt-10 space-y-10">
            {subsections.map((sub, i) => (
              <Reveal key={i} delay={120}>
                <article className="rounded-3xl border border-[var(--line)] bg-paper p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {sub.heading}
                  </h3>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-muted">
                    {sub.body.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                  {sub.bullets && (
                    <ul className="mt-4 space-y-2">
                      {sub.bullets.map((b, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-base leading-relaxed text-ink-muted"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-coral"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {hasFaq && (
          <Reveal delay={160}>
            <div className="mt-10 rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {faqH2}
              </h3>
              <dl className="mt-4 divide-y divide-[var(--line)]">
                {faqs.map((f, i) => (
                  <div key={i} className="py-4">
                    <dt className="font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-base leading-relaxed text-ink-muted">
                      {f.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
