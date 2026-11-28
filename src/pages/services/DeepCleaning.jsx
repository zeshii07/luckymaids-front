import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Home,
  Leaf,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
  UserCheck,
  Wrench,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import RelatedServices from "../../components/RelatedServices";
import SeoContentSection from "../../components/SeoContentSection";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1604881991720-f91add269bed?auto=format&fit=crop&w=1800&q=85";
const RESIDENTIAL_IMAGE =
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80";
const COMMERCIAL_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80";

const villaFurnished = [
  { id: "vf1", name: "1 Bedroom Villa", price: 400, original: 450 },
  { id: "vf2", name: "2 Bedroom Villa", price: 500, original: 550 },
  { id: "vf3", name: "3 Bedroom Villa", price: 600, original: 700, popular: true },
  { id: "vf4", name: "4 Bedroom Villa", price: 700, original: 800 },
  { id: "vf5", name: "5 Bedroom Villa", price: 800, original: 950 },
];

const villaUnfurnished = [
  { id: "vu1", name: "1 Bedroom Villa", price: 350, original: 400 },
  { id: "vu2", name: "2 Bedroom Villa", price: 450, original: 500 },
  { id: "vu3", name: "3 Bedroom Villa", price: 550, original: 650, popular: true },
  { id: "vu4", name: "4 Bedroom Villa", price: 650, original: 750 },
  { id: "vu5", name: "5 Bedroom Villa", price: 750, original: 900 },
];

const apartments = [
  { id: "ap0", name: "Studio Apartment", price: 250, original: 300 },
  { id: "ap1", name: "1 Bedroom Apartment", price: 300, original: 350, popular: true },
  { id: "ap2", name: "2 Bedroom Apartment", price: 350, original: 400 },
  { id: "ap3", name: "3 Bedroom Apartment", price: 400, original: 450 },
];

const trustItems = [
  { icon: UserCheck, label: "Trained professionals" },
  { icon: Leaf, label: "Eco-conscious products" },
  { icon: ShieldCheck, label: "Careful and reliable" },
  { icon: Clock3, label: "Flexible scheduling" },
];

const recommendedFor = [
  "New homes and apartments",
  "Seasonal villa cleaning",
  "Post-renovation properties",
  "Before or after special events",
  "End-of-tenancy cleaning",
  "Commercial offices",
  "Restaurants and cafés",
  "Clinics and medical spaces",
  "Schools and nurseries",
  "Hotels and holiday homes",
  "Property management companies",
  "Retail and hospitality spaces",
];

const whyChooseFeatures = [
  {
    icon: UserCheck,
    title: "Experienced professionals",
    desc: "Trained cleaners follow detailed checklists to deliver consistent results across residential and commercial properties.",
  },
  {
    icon: Leaf,
    title: "Thoughtful product selection",
    desc: "We choose effective cleaning solutions with household safety and surface compatibility in mind.",
  },
  {
    icon: Wrench,
    title: "Professional equipment",
    desc: "Specialized vacuums, steam tools, scrubbers, and extraction equipment help reach beyond routine cleaning.",
  },
  {
    icon: ClipboardList,
    title: "Customized cleaning plans",
    desc: "The scope is adapted to your property type, layout, condition, priorities, and requested areas.",
  },
  {
    icon: Tag,
    title: "Clear package pricing",
    desc: "Package prices are shown upfront, while custom requirements can be confirmed before work begins.",
  },
  {
    icon: BadgeCheck,
    title: "Quality-focused service",
    desc: "We combine systematic workflows with careful finishing to create a cleaner, fresher environment.",
  },
];

const processSteps = [
  { title: "Property assessment", desc: "We identify high-priority areas and confirm the cleaning scope." },
  { title: "High-level dust removal", desc: "Ceilings, vents, corners, fixtures, shelves, and hidden surfaces are addressed." },
  { title: "Kitchen detailing", desc: "Worktops, sinks, cabinet exteriors, backsplash, appliances, switches, and grout are cleaned." },
  { title: "Bathroom sanitization", desc: "Fixtures, glass, tiles, grout, basins, showers, and ventilation areas receive detailed care." },
  { title: "Bedrooms and living areas", desc: "Furniture, wardrobes, mirrors, accessible windows, floors, and frequently used surfaces are cleaned." },
  { title: "Floor care", desc: "Appropriate methods are selected for marble, tile, wood, vinyl, laminate, and other flooring." },
];

const benefits = [
  { title: "Fresher indoor spaces", desc: "Removing accumulated dust and residue helps rooms feel cleaner and more comfortable." },
  { title: "Detailed sanitization", desc: "High-touch and frequently used areas receive more attention than in routine housekeeping." },
  { title: "Better surface care", desc: "Suitable cleaning methods help protect furniture, fixtures, and flooring from avoidable wear." },
  { title: "Improved presentation", desc: "A detailed clean can make homes and workplaces feel brighter and more welcoming." },
  { title: "Less hidden buildup", desc: "Hard-to-reach areas are included to reduce dust and grime that ordinary cleaning may miss." },
  { title: "More free time", desc: "A professional team handles the demanding work so you can focus on other priorities." },
];

const faqs = [
  {
    q: "How often should I schedule deep cleaning?",
    a: "Many homes schedule deep cleaning every three to six months. Properties with pets, frequent visitors, renovation dust, or heavier daily use may need it more often.",
  },
  {
    q: "How long does deep cleaning take?",
    a: "Timing depends on the property size, condition, team size, and selected scope. We can provide a more accurate estimate after reviewing your requirements.",
  },
  {
    q: "Do I need to provide cleaning materials?",
    a: "No. The team can arrive with the agreed cleaning products, tools, and equipment. Mention any product or surface restrictions before the appointment.",
  },
  {
    q: "Are your products suitable for homes with children or pets?",
    a: "We can select suitable products based on your household requirements. Tell us about children, pets, allergies, or sensitive surfaces when booking.",
  },
  {
    q: "Can I book a weekend appointment?",
    a: "Weekend and public-holiday appointments may be available depending on the schedule. Confirm your preferred date when requesting a booking.",
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-indigo-deep">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-display font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-7 text-ink-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

// Interactive tabbed package picker — segmented tabs with an animated active
// indicator and redesigned package tiles that use the brand palette instead of
// uniform white cards.
function PackageTabs({ tabs, addedId, onAdd, reduceMotion }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  const active = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <div className="mt-12">
      {/* Segmented tab bar */}
      <div className="flex flex-wrap justify-center gap-2 rounded-full bg-ink/5 p-1.5 sm:inline-flex sm:gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                isActive ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="pkg-tab-pill"
                  initial={false}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-md ring-1 ring-[var(--line)]"
                />
              )}
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active tab description */}
      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-muted">
        <BadgeCheck className="h-4 w-4 text-mint-deep" />
        {active.type === "Apartment"
          ? "Studios and apartments — annual deep cleans, move-in or move-out."
          : active.type === "Unfurnished"
          ? "Vacant, move-in, or move-out villas — slightly lower scope, lower price."
          : "Occupied or furnished villas — full top-to-bottom detailing."}
      </div>

      {/* Package grid (animated swap) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? false : { opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {active.data.map((pkg, index) => (
            <PackageTile
              key={pkg.id}
              pkg={pkg}
              type={active.type}
              accentIndex={index}
              added={addedId === pkg.id}
              onAdd={onAdd}
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Redesigned package tile — palette-driven, with a color bar, savings chip, and
// an add-to-cart button that flips to a confirmation state.
function PackageTile({ pkg, type, accentIndex, added, onAdd, reduceMotion }) {
  const palette = [
    { bar: "bg-coral", soft: "bg-coral-soft", text: "text-coral-deep", glow: "shadow-coral/30" },
    { bar: "bg-violet", soft: "bg-violet-soft", text: "text-violet-deep", glow: "shadow-violet/30" },
    { bar: "bg-mint-deep", soft: "bg-mint-soft", text: "text-emerald-700", glow: "shadow-emerald-500/30" },
  ];
  const c = palette[accentIndex % palette.length];
  const savings = pkg.original - pkg.price;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: reduceMotion ? 0 : Math.min(accentIndex * 0.05, 0.2) }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
        pkg.popular ? "border-coral ring-2 ring-coral/30" : "border-[var(--line)]"
      }`}
    >
      {/* Top color bar */}
      <div className={`h-1.5 w-full ${c.bar}`} />

      {pkg.popular && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          Popular
        </div>
      )}

      <div className={`flex flex-1 flex-col p-6 ${c.soft}`}>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
          {type === "Apartment" ? (
            <Building2 className={`h-6 w-6 ${c.text}`} />
          ) : (
            <Home className={`h-6 w-6 ${c.text}`} />
          )}
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
          {type}
        </p>
        <h3 className="mt-2 text-lg font-bold text-ink">{pkg.name}</h3>

        <div className="mt-5 flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className={`text-4xl font-black tracking-tight ${c.text}`}>
            {pkg.price}
          </span>
          <span className="pb-1 text-sm font-bold text-ink-muted">AED</span>
          <span className="pb-1 text-sm text-ink-muted line-through">
            {pkg.original} AED
          </span>
        </div>

        <div className="mt-3 inline-flex w-fit items-center rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-emerald-700">
          <Tag className="mr-1.5 h-3.5 w-3.5" /> Save {savings} AED
        </div>

        <div className="mt-6 flex-1" />

        <motion.button
          type="button"
          onClick={() => onAdd(pkg, type)}
          whileTap={{ scale: 0.95 }}
          className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition-colors ${
            added
              ? "bg-mint-deep text-ink"
              : `bg-ink text-white hover:${c.bar} hover:text-ink`
          }`}
        >
          {added ? (
            <>
              <CheckCircle2 className="h-4 w-4" /> Added to cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" /> Add to cart
            </>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}

function PackageCard({ pkg, type, tone, added, onAdd, reduceMotion }) {
  const isBlue = tone === "blue";
  const accent = isBlue ? "text-indigo-deep" : "text-indigo-deep";
  const soft = isBlue ? "bg-indigo-soft" : "bg-indigo-soft";
  const button = isBlue
    ? "bg-indigo-deep hover:bg-indigo-deep focus-visible:ring-indigo"
    : "bg-indigo-deep hover:bg-indigo-deep focus-visible:ring-indigo";
  const savings = pkg.original - pkg.price;

  return (
    <motion.article
      variants={sectionReveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
        pkg.popular ? "border-mint ring-1 ring-indigo/30" : "border-[var(--line)]"
      }`}
    >
      {pkg.popular && (
        <div className="absolute right-4 top-4 z-10 rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          Popular
        </div>
      )}

      <div className={`flex flex-1 flex-col p-6 ${soft}`}>
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
          {type === "Apartment" ? (
            <Building2 className={`h-6 w-6 ${accent}`} />
          ) : (
            <Home className={`h-6 w-6 ${accent}`} />
          )}
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
          {type}
        </p>
        <h3 className="mt-2 text-xl font-bold text-ink">{pkg.name}</h3>

        <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className={`text-4xl font-black tracking-tight ${accent}`}>
            {pkg.price}
          </span>
          <span className="pb-1 text-sm font-bold text-ink-muted">AED</span>
          <span className="pb-1 text-sm text-ink-muted line-through">
            {pkg.original} AED
          </span>
        </div>

        <div className="mt-4 inline-flex w-fit items-center rounded-full bg-mint-soft px-3 py-1.5 text-xs font-bold text-mint-deep">
          <Tag className="mr-1.5 h-3.5 w-3.5" /> Save {savings} AED
        </div>

        <ul className="mt-6 space-y-2 text-sm text-ink-muted">
          <li className="flex items-center gap-2"><Check className="h-4 w-4 text-mint-deep" /> Detailed cleaning workflow</li>
          <li className="flex items-center gap-2"><Check className="h-4 w-4 text-mint-deep" /> Equipment included</li>
          <li className="flex items-center gap-2"><Check className="h-4 w-4 text-mint-deep" /> Booking confirmation required</li>
        </ul>
      </div>

      <div className="p-4">
        <button
          type="button"
          onClick={() => onAdd(pkg, type)}
          disabled={added}
          aria-live="polite"
          className={`inline-flex w-full items-center justify-center rounded-2xl px-4 py-3.5 text-sm font-bold text-white shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-default ${
            added ? "bg-mint-deep" : button
          }`}
        >
          {added ? (
            <><CheckCircle2 className="mr-2 h-4 w-4" /> Added to cart</>
          ) : (
            <><ShoppingCart className="mr-2 h-4 w-4" /> Add package</>
          )}
        </button>
      </div>
    </motion.article>
  );
}

export default function DeepCleaning() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const resetTimer = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleAddPackage = (pkg, type) => {
    addToCart({
      id: pkg.id,
      service: `Deep Clean: ${pkg.name} (${type})`,
      totalAmount: pkg.price,
      isPackage: true,
      quantity: 1,
    });

    setAddedId(pkg.id);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setAddedId(null), 1800);
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white pt-20 text-ink">
      <Helmet>
        <title>Deep Cleaning Services Dubai | Byt Cleaning</title>
        <meta
          name="description"
          content="Professional deep cleaning services in Dubai — kitchen, bathroom, carpet and grout deep clean for homes and offices. Book deep cleaning in Dubai from AED 35/hr."
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </Helmet>

      <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-indigo-soft sm:min-h-[720px] lg:min-h-[760px]">
        <img
          src={HERO_IMAGE}
          alt="Professional deep-cleaning team restoring a bright Dubai home to a spotless finish"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
          onError={(e) => {
            // Graceful fallback: if the primary Unsplash image fails (rare
            // network/host blocks), swap to a reliable alternate so the hero
            // never renders with a broken/empty background.
            const fallback =
              "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=85";
            if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/30 to-ink/10 sm:from-ink/55 sm:via-ink/20 sm:to-transparent" />
        {/* Mobile bottom scrim so the trust items stay legible over busy photo */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent sm:hidden" aria-hidden="true" />

        <div className="relative mx-auto flex w-full max-w-7xl items-center px-5 pt-24 pb-12 sm:min-h-[720px] sm:px-8 sm:py-20 lg:min-h-[760px] lg:px-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-4xl"
          >
            <Link
              to="/services"
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/20 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mb-7 sm:px-4 sm:py-2 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" /> Back to services
            </Link>

            <div className="mb-4 flex flex-wrap gap-2 sm:mb-5">
              <span className="rounded-full bg-coral px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-ink sm:bg-indigo/90 sm:text-white">
                Deep cleaning in Dubai
              </span>
              <span className="rounded-full border border-white/40 bg-black/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                Homes · Villas · Offices
              </span>
            </div>

            <h1 className="max-w-4xl text-[1.9rem] font-display font-black leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-7xl lg:leading-[1.05]">
              A deeper clean for spaces that deserve extra attention.
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-white/90 drop-shadow-sm sm:mt-6 sm:text-lg lg:text-xl lg:leading-8">
              Detailed cleaning for apartments, villas, and workplaces, with flexible packages and a systematic top-to-bottom approach.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection("villa-section")}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 font-bold text-ink shadow-xl transition hover:-translate-y-0.5 hover:bg-[var(--line)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <Home className="mr-2 h-5 w-5 text-indigo-deep" /> Villa packages
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("apartment-section")}
                className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-3.5 font-bold text-ink shadow-xl transition hover:-translate-y-0.5 hover:bg-coral-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <Building2 className="mr-2 h-5 w-5" /> Apartment packages
              </button>
            </div>

            <div className="mt-7 grid max-w-4xl grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3">
              {trustItems.map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-2xl border border-white/30 bg-black/20 p-2.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md sm:p-3 sm:text-sm">
                  <Icon className="mb-1.5 h-4 w-4 text-coral sm:mb-2 sm:h-5 sm:w-5" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mt-4 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-4 rounded-3xl border border-[var(--line)] bg-white p-5 shadow-xl sm:grid-cols-3 sm:p-6">
          {[
            ["From 250 AED", "Apartment packages"],
            ["Clear options", "Furnished and unfurnished"],
            ["Flexible booking", "Subject to availability"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl bg-paper p-5 text-center">
              <p className="text-xl font-black text-ink">{value}</p>
              <p className="mt-1 text-sm text-ink-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="More than routine cleaning"
            title="Detailed care for the places ordinary cleaning can miss"
            description="Deep cleaning focuses on accumulated dust, residue, grease, and difficult-to-reach areas. The service scope can be adjusted to suit your property and priorities."
          />

          <motion.div
            variants={sectionReveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {recommendedFor.map((item) => (
              <div key={item} className="group flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-indigo/30 hover:shadow-md">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-deep" />
                <span className="text-sm font-semibold leading-6 text-ink-soft">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Why choose us"
            title="A professional process, presented clearly"
            description="The page now communicates the service in shorter, easier-to-scan sections without losing the useful details customers need."
          />

          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseFeatures.map(({ icon: Icon, title, desc }, index) => (
              <motion.li
                key={title}
                variants={sectionReveal}
                initial={reduceMotion ? false : "hidden"}
                whileInView={reduceMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.2) }}
                className="flex items-start gap-4 bg-white p-6"
              >
                <span className="section-numeral shrink-0 text-xl font-bold text-coral" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-soft">
                    <Icon className="h-5 w-5 text-indigo-deep" />
                  </div>
                  <h3 className="font-display text-lg font-bold leading-tight text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                align="left"
                eyebrow="Our process"
                title="A clear top-to-bottom workflow"
                description="Each appointment is adapted to the selected package and the actual condition of the property."
              />
              <button
                type="button"
                onClick={() => scrollToSection("villa-section")}
                className="mt-8 inline-flex items-center font-bold text-indigo-deep transition hover:text-ink-soft"
              >
                Explore packages <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>

            <ol className="space-y-4">
              {processSteps.map((step, index) => (
                <motion.li
                  key={step.title}
                  variants={sectionReveal}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "visible"}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-[auto_1fr] gap-4 rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm sm:gap-6 sm:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-sm font-black text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">{step.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Residential and commercial"
            title="One service, adapted to different spaces"
            description="Choose a package for your property type, then share any special priorities when confirming the booking."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
              {
                image: RESIDENTIAL_IMAGE,
                imgAlt: "Residential deep cleaning services in Dubai for apartments and villas",
                icon: Home,
                title: "Residential deep cleaning",
                desc: "For apartments, villas, townhouses, studios, and occupied or vacant homes.",
                points: ["Kitchens and bathrooms", "Bedrooms and living areas", "Accessible windows and floors"],
              },
              {
                image: COMMERCIAL_IMAGE,
                imgAlt: "Commercial deep cleaning services in Dubai for offices and retail",
                icon: Building2,
                title: "Commercial deep cleaning",
                desc: "For offices, retail spaces, restaurants, clinics, gyms, and other business environments.",
                points: ["Workspaces and reception areas", "High-touch surfaces", "Shared facilities and floors"],
              },
            ].map(({ image, icon: Icon, title, desc, points, imgAlt }) => (
              <motion.article
                key={title}
                variants={sectionReveal}
                initial={reduceMotion ? false : "hidden"}
                whileInView={reduceMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="group relative min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10"
              >
                <img src={image} alt={imgAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
                    <Icon className="h-7 w-7 text-mint" />
                  </div>
                  <h3 className="mt-6 text-3xl font-bold">{title}</h3>
                  <p className="mt-3 max-w-xl leading-7 text-[var(--line)]">{desc}</p>
                  <ul className="mt-6 grid gap-2 text-sm font-semibold text-white sm:grid-cols-2">
                    {points.map((point) => (
                      <li key={point} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-mint" /> {point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="villa-section" className="scroll-mt-24 bg-gradient-to-b from-white via-mint-soft/40 to-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Pricing"
            title="Pick your deep-cleaning package"
            description="Switch between furnished villas, unfurnished villas, and apartments. Prices are in AED. Confirm the final scope, access details, property condition, and availability before the appointment."
          />

          <PackageTabs
            tabs={[
              { id: "furnished", label: "Villa · Furnished", icon: Home, data: villaFurnished, type: "Furnished" },
              { id: "unfurnished", label: "Villa · Unfurnished", icon: Home, data: villaUnfurnished, type: "Unfurnished" },
              { id: "apartment", label: "Apartments", icon: Building2, data: apartments, type: "Apartment" },
            ]}
            addedId={addedId}
            onAdd={handleAddPackage}
            reduceMotion={reduceMotion}
          />
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Benefits" title="What a professional deep clean can improve" />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.article
                key={benefit.title}
                variants={sectionReveal}
                initial={reduceMotion ? false : "hidden"}
                whileInView={reduceMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.16) }}
                className="rounded-3xl border border-[var(--line)] bg-white p-7 shadow-sm"
              >
                <Sparkles className="h-7 w-7 text-indigo-deep" />
                <h3 className="mt-5 text-xl font-bold">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{benefit.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
          <div className="mt-12 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={faq.q} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left font-bold text-ink transition hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo sm:p-6"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-indigo-deep transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={false}
                    animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-6 leading-7 text-ink-muted sm:px-6">{faq.a}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SeoContentSection
        eyebrow="Deep cleaning in Dubai"
        title="Deep cleaning services in Dubai — what is included, room by room"
        intro="Deep cleaning is the most thorough clean your home or office can get: a detailed, top-to-bottom service that reaches the areas daily cleaning never touches. Here is exactly what a professional deep clean with Byt Cleaning Services covers, how it is priced in Dubai, and how to prepare for your appointment."
        paragraphs={[
          "Deep cleaning services in Dubai go far beyond a quick tidy-up. While regular house cleaning keeps surfaces presentable, a professional deep clean dismantles grease, scale, dust and grime at the source: inside kitchen appliances, along grout lines, behind and under furniture, inside wardrobes, on skirting boards, ceiling corners, AC vents and window tracks. It is the service Dubai residents book before a move-out handover, after a renovation, before a family visit, or as a seasonal reset two to four times a year.",
          "Dubai's climate makes deep cleaning more necessary than in most cities. Fine desert dust enters through windows and balconies and settles deep into carpets, sofas and AC filters, while coastal humidity — especially in waterfront communities like Dubai Marina and Jumeirah Beach Residence — encourages mould and mildew in bathrooms, kitchens and AC ducts. A scheduled deep cleaning service removes this build-up before it affects your family's health, your furniture's lifespan or your tenancy deposit.",
          "Our deep cleaning teams work apartment by apartment, room by room, using professional-grade equipment and eco-friendly, family-safe products. Every appointment is led by a trained crew with a written checklist, so nothing is skipped and nothing is accidental."
        ]}
        subsections={[
          {
            heading: "What a professional deep clean includes — the full checklist",
            body: [
              "Byt deep cleaning covers every room in your property systematically. The checklist below is the standard scope we follow for apartments, villas and offices across Dubai."
            ],
            bullets: [
              "Kitchen deep cleaning: degreasing of hobs, extractor hoods and filters, inside-and-out cleaning of cabinets, oven and microwave interior cleaning, fridge deep clean, countertop and backsplash descaling, sink and drain scrubbing",
              "Bathroom deep cleaning: limescale removal from shower glass, tiles and taps, grout scrubbing and brightening, toilet sanitisation inside and out, mirror and vanity polishing, exhaust vent cleaning",
              "Bedroom and living areas: dusting of high ceilings, cornices, light fittings and fans, cleaning inside and outside wardrobes, under-bed and under-furniture cleaning, upholstery vacuuming",
              "Floors and details: skirting boards, door frames, switch plates, door tops, window tracks and sills, balcony sweeping and washing, interior glass cleaning",
              "AC vents and filters: dusting and washing of accessible vents and grilles to reduce the dust that recirculates through your home",
              "Carpets and rugs: full vacuum with edge and corner detail; optional carpet shampooing and steam cleaning can be added to any deep clean"
            ]
          },
          {
            heading: "Deep cleaning vs regular house cleaning — which one do you need?",
            body: [
              "Regular house cleaning is maintenance: vacuuming, mopping, dusting, kitchen and bathroom upkeep, typically weekly or fortnightly. Deep cleaning is restoration: it removes the accumulated grease, scale and dust that weekly cleaning cannot shift. Most Dubai homes combine the two — a deep clean once every three to six months, with regular maid visits in between. If your home has not been professionally cleaned in over six months, you are moving out, or you have completed renovation work, start with a deep clean before booking any recurring service."
            ]
          },
          {
            heading: "How much does deep cleaning cost in Dubai?",
            body: [
              "Deep cleaning in Dubai is priced by property size, condition and scope. As a market benchmark, typical Dubai rates run from roughly AED 350-550 for a studio apartment deep clean, AED 450-700 for a one-bedroom, AED 700-900 for a two-bedroom, and higher for villas, with final quotes depending on the provider, crew size and hours booked. Byt Cleaning Services quotes every deep clean upfront after you select your property type and cleaning hours — no hidden fees, no surprises on the day. Add-ons such as carpet shampooing, sofa steam cleaning or balcony glass cleaning are quoted separately so you only pay for what your home actually needs."
            ]
          },
          {
            heading: "How to prepare for your deep cleaning appointment",
            body: [
              "A little preparation makes your deep clean faster and more effective. You do not need to pre-clean anything — that is our job — but these steps help the team reach every surface."
            ],
            bullets: [
              "Clear floors of toys, clothing and clutter so the team can vacuum and mop edge to edge",
              "Empty the fridge and freezer if you would like the interiors deep cleaned",
              "Unlock or provide access to rooms, balconies and the utility area",
              "Secure valuables, jewellery and documents away, as with any service visit",
              "Let us know in advance about pets, fragile items or areas you would like us to prioritise"
            ]
          },
          {
            heading: "Deep cleaning for apartments, villas, offices and Airbnbs",
            body: [
              "Apartments in towers across Dubai Marina, Business Bay, JLT and Downtown benefit most from kitchen and bathroom deep cleaning, AC vent dusting and balcony washing, where dust and humidity collect fastest. Villas in communities like Arabian Ranches, Dubai Hills and Jumeirah add staircases, maid's rooms, patios and larger floor areas to the scope. Offices and retail spaces book deep cleaning overnight or on weekends, focusing on high-touch surfaces, kitchenettes and washrooms. Short-term rental hosts use our deep cleaning service between guest stays to keep five-star review scores — linens fresh, bathrooms descaled and every corner photo-ready."
            ]
          }
        ]}
        faqs={[
          { q: "How long does a deep cleaning service take?", a: "A studio deep clean typically takes 3-4 hours with one cleaner, a one-bedroom around 4-5 hours, and villas are usually completed by a 2-3 person crew within 6-8 hours. You can add extra hours when booking if you know your property needs more time." },
          { q: "Do I need to be home during the deep clean?", a: "No. Most clients hand over keys or arrange building access and go to work. We complete the agreed checklist and send photos of the finished clean on request." },
          { q: "What cleaning products do you use?", a: "We use professional-grade, eco-friendly products that are safe for children and pets. If you prefer specific products in your home, leave them out and the team will use them." },
          { q: "How often should a Dubai home be deep cleaned?", a: "Every 3-6 months for most homes, or immediately after renovations, before handovers, before events, and at the change of seasons when dust and humidity peak." },
          { q: "Do you offer deep cleaning in my area of Dubai?", a: "Yes — we cover all Dubai communities, with dedicated deep cleaning coverage in Dubai Marina, Downtown, Business Bay, JBR, Palm Jumeirah and every surrounding area." }
        ]}
      />

      <RelatedServices intro="Complete your detailed clean with specialist fabric care or an empty-property service." services={[
        { title: "Deep Cleaning Dubai Marina", description: "Dedicated deep cleaning for Marina towers and holiday homes — apartment deep cleans, turnovers and handovers.", to: "/deep-cleaning-dubai-marina", linkText: "See Marina deep cleaning" },
        { title: "Furniture Cleaning", description: "Refresh sofas, mattresses, carpets, and other upholstered surfaces after your deep clean.", to: "/furniture-cleaning-dubai", linkText: "Visit furniture cleaning" },
        { title: "Move-In & Move-Out Cleaning", description: "Prepare an empty home for handover, a new tenant, or your arrival.", to: "/move-in-move-out-cleaning-dubai", linkText: "Visit move-in and move-out cleaning" },
      ]} />

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center shadow-2xl sm:px-10 sm:py-20">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-indigo/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-mint">Ready to book?</p>
            <h2 className="mt-4 text-3xl font-display font-black text-white sm:text-5xl">Choose a package and start your booking.</h2>
            <p className="mt-5 text-base leading-7 text-[var(--line)] sm:text-lg">Select the closest property size. Your team can confirm the final details before the appointment.</p>
            <button
              type="button"
              onClick={() => scrollToSection("villa-section")}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-4 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-[var(--line)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              View packages <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
