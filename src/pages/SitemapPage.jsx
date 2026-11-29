import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Home as HomeIcon, Sparkles, MapPin, Phone } from "lucide-react";
import Reveal from "../components/primitives/Reveal";

const groups = [
  {
    icon: HomeIcon,
    title: "Main Pages",
    links: [
      { name: "Home — Byt Cleaning Services", to: "/" },
      { name: "All Cleaning Services in Dubai", to: "/cleaning-services-dubai" },
      { name: "Areas We Serve Across Dubai", to: "/areas-we-serve" },
      { name: "About Byt Cleaning Services", to: "/about-us" },
      { name: "Contact Us", to: "/contact-us" },
      { name: "Pricing", to: "/pricing" },
    ],
  },
  {
    icon: Sparkles,
    title: "Cleaning Services in Dubai",
    links: [
      { name: "Deep Cleaning Services Dubai", to: "/deep-cleaning-services-dubai" },
      { name: "Deep Cleaning Dubai Marina", to: "/deep-cleaning-dubai-marina" },
      { name: "Maid Services Dubai", to: "/maid-services-dubai" },
      { name: "Residential Cleaning Services Dubai", to: "/residential-cleaning-services-dubai" },
      { name: "Commercial Cleaning Services Dubai", to: "/commercial-cleaning-services-dubai" },
      { name: "Sofa, Carpet & Furniture Cleaning Dubai", to: "/furniture-cleaning-dubai" },
      { name: "Move-In & Move-Out Cleaning Dubai", to: "/move-in-move-out-cleaning-dubai" },
      { name: "Babysitting Services Dubai", to: "/babysitting-services-dubai" },
      { name: "Babysitting & Maid Combined Service", to: "/babysitting-maid-services-dubai" },
    ],
  },
  {
    icon: FileText,
    title: "Cleaning Guides & Blog",
    links: [
      { name: "All Blog Articles", to: "/blog" },
      { name: "15 Signs Your Home Needs Professional Deep Cleaning", to: "/blog/15-signs-your-home-needs-professional-deep-cleaning" },
      { name: "Weekly vs Monthly Maid Service — Which Is Right?", to: "/blog/weekly-vs-monthly-maid-service-which-is-right" },
      { name: "How Often Should You Deep Clean Your Home in Dubai?", to: "/blog/how-often-should-you-deep-clean-your-home-in-dubai" },
      { name: "How to Choose the Right Maid Service in Dubai", to: "/blog/how-to-choose-the-right-maid-service-in-dubai" },
      { name: "Regular Cleaning vs Deep Cleaning in Dubai", to: "/blog/regular-cleaning-vs-deep-cleaning-dubai" },
      { name: "The Ultimate Move-Out Cleaning Checklist for Dubai Tenants", to: "/blog/ultimate-move-out-cleaning-checklist-dubai" },
      { name: "Why Professional Sofa Cleaning Is Important for Dubai Homes", to: "/blog/why-professional-sofa-cleaning-is-important-in-dubai" },
    ],
  },
  {
    icon: Phone,
    title: "Booking & Quotes",
    links: [
      { name: "Book a Cleaning Service", to: "/book-cleaning-service" },
      { name: "Request a Free Quote", to: "/request-a-quote" },
    ],
  },
];

const totalLinks = groups.reduce((sum, g) => sum + g.links.length, 0);

export default function SitemapPage() {
  return (
    <div className="bg-white pt-24 pb-20 min-h-screen">
      <Helmet>
        <title>Sitemap | Byt Cleaning Services Dubai</title>
        <meta
          name="description"
          content="Full sitemap of Byt Cleaning Services Dubai — every cleaning service page, blog article, area and booking link in one place. Find what you need fast."
        />
        <link rel="canonical" href="https://bytcleaners.wuaze.com/sitemap/" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <section className="container mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-coral-soft px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-indigo-deep">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Site Index
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Sitemap — Every Page on Byt Cleaning Services
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Browse every cleaning service, area, blog article and booking
            link on our site in one place. {totalLinks} pages in total — all
            of our professional cleaning services for homes, businesses and
            holiday homes across Dubai.
          </p>
          <p className="mt-3 text-sm text-ink-muted">
            Prefer the machine-readable XML sitemap for search engines? See{" "}
            <a
              href="/sitemap.xml"
              className="font-semibold text-indigo-deep underline underline-offset-4 hover:text-indigo"
            >
              sitemap.xml
            </a>
            .
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {groups.map((group, gi) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={gi * 80}>
                <section className="rounded-3xl border border-[var(--line)] bg-paper p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-soft text-indigo-deep">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {group.title}
                    </h2>
                  </div>
                  <ul className="mt-6 divide-y divide-[var(--line)]">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="group flex items-center justify-between gap-3 py-3 text-ink transition hover:text-indigo-deep"
                        >
                          <span className="text-base leading-6">{link.name}</span>
                          <ArrowRight
                            className="h-4 w-4 flex-none text-ink-muted transition group-hover:translate-x-1 group-hover:text-indigo-deep"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 rounded-3xl bg-ink p-8 text-center text-white">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Ready to book your cleaning service in Dubai?
            </h2>
            <p className="mt-3 text-ink-muted">
              Get a free quote or book online in minutes — we serve every
              community across Dubai.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                to="/request-a-quote"
                className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 font-bold text-white transition hover:bg-indigo-deep"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/971553730702"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
