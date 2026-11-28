import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Building2,
  Calendar,
  CheckCircle,
  Clock3,
  Gem,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  ShieldCheck,
  Sofa,
  Sparkles,
  SprayCan,
  Star,
  Truck,
  UserRoundCheck,
} from "lucide-react";
import { ServiceIndex, PrimaryButton, Eyebrow } from "../components/primitives";
import SeoContentSection from "../components/SeoContentSection";

const canonicalServicePaths = {
  residential: "/residential-cleaning-services-dubai",
  "deep-cleaning": "/deep-cleaning-services-dubai",
  "move-in-out": "/move-in-move-out-cleaning-dubai",
  commercial: "/commercial-cleaning-services-dubai",
  furniture: "/furniture-cleaning-dubai",
  "maid-services": "/maid-services-dubai",
  babysitting: "/babysitting-services-dubai",
  "babysitting-maid": "/babysitting-maid-services-dubai",
};

const serviceData = {
  residential: {
    slug: "residential",
    title: "Residential Cleaning",
    subtitle: "Your home, perfectly maintained.",
    shortIntro:
      "Flexible home cleaning for apartments, villas, townhouses, and everyday household needs.",
    description:
      "Our residential cleaning service helps keep living spaces fresh, organized, and comfortable. We tailor each visit around your property size, preferred schedule, and the areas that need the most attention.",
    image:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1f1?auto=format&fit=crop&w=1800&q=82",
    icon: Home,
    accent: "from-mint to-indigo-deep",
    features: [
      "Dusting all surfaces and fixtures",
      "Vacuuming carpets and rugs",
      "Mopping hard floors",
      "Kitchen appliance exteriors",
      "Bathroom sanitization",
      "Making beds",
      "Emptying trash bins",
    ],
    idealFor: [
      "Apartments and villas",
      "Busy families",
      "Weekly or recurring cleaning",
      "Tenants and homeowners",
    ],
    process: [
      "Confirm your property details and preferred schedule",
      "Prioritize rooms and specific cleaning requests",
      "Complete the agreed cleaning checklist",
      "Review the service before departure",
    ],
  },

  "deep-cleaning": {
    slug: "deep-cleaning",
    title: "Deep Cleaning",
    subtitle: "When your property needs extra attention.",
    shortIntro:
      "Detailed top-to-bottom cleaning for homes, offices, and spaces that need a more intensive reset.",
    description:
      "Deep cleaning targets hidden dust, grease, residue, buildup, and difficult-to-reach areas that routine cleaning may not cover. It is suitable for seasonal cleaning, special occasions, post-renovation care, and complete property refreshes.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=82",
    icon: Sparkles,
    accent: "from-indigo to-indigo-deep",
    features: [
      "Inside oven and refrigerator cleaning",
      "Baseboard scrubbing",
      "Window sill and frame washing",
      "Ceiling fan dusting",
      "Grout scrubbing",
      "Light fixture cleaning",
      "Detailed wall spot cleaning",
    ],
    idealFor: [
      "Seasonal cleaning",
      "Post-renovation properties",
      "Move preparation",
      "Homes requiring a full reset",
    ],
    process: [
      "Assess property condition and high-priority areas",
      "Remove dust from high and hidden surfaces",
      "Deep clean kitchens, bathrooms, and living areas",
      "Complete final sanitization and inspection",
    ],
    detailPath: "/services/deep-cleaning",
  },

  "move-in-out": {
    slug: "move-in-out",
    title: "Move-In / Move-Out Cleaning",
    subtitle: "A fresh start in a spotless space.",
    shortIntro:
      "Complete empty-property cleaning designed for tenants, landlords, owners, and property managers.",
    description:
      "Moving is already demanding. Our move-in and move-out cleaning service prepares the property for handover, inspection, new tenants, or your own arrival by focusing on empty-room surfaces, storage areas, fixtures, and final presentation.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=82",
    icon: Truck,
    accent: "from-amber-500 to-orange-700",
    features: [
      "Complete empty-property cleaning",
      "Inside cabinet and drawer wiping",
      "Deep appliance cleaning",
      "Garage sweep-out",
      "Window cleaning",
      "Carpet vacuuming",
      "Final touch-up sanitization",
    ],
    idealFor: [
      "Tenant handovers",
      "New property arrivals",
      "Landlords and property managers",
      "Vacant apartments and villas",
    ],
    process: [
      "Review property condition and access details",
      "Clean rooms, storage, fixtures, and appliances",
      "Focus on handover-sensitive areas",
      "Complete a final walkthrough",
    ],
    detailPath: "/services/move-in-out",
  },

  commercial: {
    slug: "commercial",
    title: "Commercial Cleaning",
    subtitle: "Professional spaces deserve professional care.",
    shortIntro:
      "Cleaning plans for offices, shops, restaurants, clinics, and other business environments.",
    description:
      "Our commercial cleaning services support clean, presentable, and organized workplaces. Plans can be adapted around operating hours, property size, visitor traffic, hygiene priorities, and recurring service requirements.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=82",
    icon: Building2,
    accent: "from-violet-500 to-indigo-800",
    features: [
      "Office desk and workstation wiping",
      "Breakroom sanitization",
      "Restroom deep cleaning",
      "Glass door cleaning",
      "Floor care",
      "Trash removal and recycling",
      "Disinfecting high-touch areas",
    ],
    idealFor: [
      "Corporate offices",
      "Retail outlets",
      "Restaurants and cafés",
      "Clinics and commercial facilities",
    ],
    process: [
      "Assess the site and operating requirements",
      "Create a practical cleaning schedule",
      "Complete service using agreed checklists",
      "Review quality and recurring needs",
    ],
    detailPath: "/services/commercial",
  },

  furniture: {
    slug: "furniture",
    title: "Furniture Cleaning",
    subtitle: "Refresh upholstery and extend its usable life.",
    shortIntro:
      "Specialized care for sofas, mattresses, carpets, chairs, curtains, and other upholstered items.",
    description:
      "Furniture and soft furnishings collect dust, hair, oils, spills, residue, and odors over time. Our technicians assess fabric type, condition, and staining before selecting a suitable cleaning method.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1800&q=82",
    icon: Sofa,
    accent: "from-pink-500 to-rose-800",
    features: [
      "Deep sofa and couch extraction",
      "Stain and odor treatment",
      "Fabric-safe cleaning methods",
      "Selected leather cleaning",
      "Curtain and drape care",
      "Cushion deep cleaning",
      "Mattress and carpet cleaning",
    ],
    idealFor: [
      "Homes with pets or children",
      "Hotels and restaurants",
      "Office seating",
      "Frequently used upholstery",
    ],
    process: [
      "Inspect fabric and existing damage",
      "Vacuum and pre-treat suitable areas",
      "Clean using an appropriate method",
      "Review results and explain drying requirements",
    ],
    detailPath: "/services/furniture",
  },

  "maid-services": {
    slug: "maid-services",
    title: "Maid Services",
    subtitle: "Flexible household support built around your routine.",
    shortIntro:
      "Hourly or recurring maid assistance for housekeeping, organization, and everyday home tasks.",
    description:
      "Our maid services are designed for households that need reliable help with regular upkeep. Service plans can be adjusted around your schedule, preferred number of hours, household priorities, and recurring requirements.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=82",
    icon: SprayCan,
    accent: "from-indigo to-indigo-deep",
    features: [
      "General housekeeping",
      "Dusting and floor cleaning",
      "Kitchen tidying",
      "Bathroom cleaning",
      "Bed making",
      "Laundry assistance when agreed",
      "Flexible hourly scheduling",
    ],
    idealFor: [
      "Busy professionals",
      "Families requiring regular help",
      "Recurring weekly support",
      "Short hourly appointments",
    ],
    process: [
      "Select the required number of hours",
      "Share household priorities",
      "Complete tasks within the booked time",
      "Adjust future visits based on your needs",
    ],
    detailPath: "/services/maid-services",
  },

  babysitting: {
    slug: "babysitting",
    title: "Babysitting Services",
    subtitle: "Dependable support for families and children.",
    shortIntro:
      "Flexible family assistance with child supervision and agreed light household support.",
    description:
      "Our babysitting service helps families who need dependable assistance for a scheduled period. Requirements, routines, responsibilities, and safety expectations should be clearly discussed before the appointment.",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1800&q=82",
    icon: Baby,
    accent: "from-fuchsia-500 to-purple-800",
    features: [
      "Child supervision",
      "Child meal preparation when agreed",
      "Light housekeeping",
      "Engaging age-appropriate activities",
      "Homework assistance",
      "Routine support",
      "Clear safety instructions",
    ],
    idealFor: [
      "Parents needing scheduled support",
      "Short appointments",
      "Family events",
      "Routine household assistance",
    ],
    process: [
      "Discuss the child's routine and requirements",
      "Confirm duties and emergency contacts",
      "Follow agreed safety and care instructions",
      "Provide clear handover at the end",
    ],
    detailPath: "/services/babysitting",
  },
};

const routeAliases = {
  deep: "deep-cleaning",
  move: "move-in-out",
  "move-in": "move-in-out",
  "move-out": "move-in-out",
  maid: "maid-services",
};

const serviceOrder = [
  "residential",
  "deep-cleaning",
  "move-in-out",
  "commercial",
  "furniture",
  "maid-services",
  "babysitting",
];

const trustPoints = [
  {
    icon: UserRoundCheck,
    title: "Professional support",
    text: "Services are planned around the property, schedule, and customer requirements.",
  },
  {
    icon: Leaf,
    title: "Considered products",
    text: "Suitable cleaning products and methods are selected for the surfaces being treated.",
  },
  {
    icon: Calendar,
    title: "Flexible scheduling",
    text: "One-time and recurring appointments may be arranged subject to availability.",
  },
  {
    icon: ShieldCheck,
    title: "Clear communication",
    text: "Scope, access, timing, and special requirements are discussed before service.",
  },
];

function resolveServiceId(id) {
  if (!id) return null;
  return routeAliases[id] || id;
}

export default function ServiceDetail() {
  const { id } = useParams();
  const prefersReducedMotion = useReducedMotion();

  const resolvedId = resolveServiceId(id);
  const service = serviceData[resolvedId];
  const allServices = useMemo(
    () => serviceOrder.map((serviceId) => serviceData[serviceId]),
    [],
  );

  if (!service) {
    return <UnknownService services={allServices} />;
  }

  const ServiceIcon = service.icon;

  const revealProps = {
    initial: prefersReducedMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: prefersReducedMotion ? 0 : 0.45 },
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white pb-24 pt-20">
      <Helmet>
        <title>{`${service.title} Dubai | Byt Cleaning Services`}</title>
        <meta
          name="description"
          content={`${service.shortIntro} Explore what is included and request a booking or personalized quotation from Byt Cleaning Services.`}
        />
      </Helmet>

      <section className="relative isolate min-h-[610px] overflow-hidden bg-ink">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className={`absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t ${service.accent} opacity-30`} />

        <div className="container relative mx-auto flex min-h-[610px] items-end px-5 pb-14 pt-28 sm:px-6 md:items-center md:pb-20">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
            className="max-w-4xl"
          >
            <Link
              to="/services"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur">
              <ServiceIcon className="h-7 w-7" />
            </div>

            <span className="block text-sm font-bold uppercase tracking-[0.24em] text-mint">
              Byt Cleaning Services
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              {service.title}
            </h1>
            <p className="mt-4 text-xl font-medium text-indigo/30">
              {service.subtitle}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--line)] sm:text-lg">
              {service.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo px-6 py-3.5 font-bold text-white shadow-lg shadow-ink/30 transition hover:-translate-y-0.5 hover:bg-indigo-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Book This Service
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Free Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mt-3 px-5 sm:px-6">
        <div className="container mx-auto grid max-w-6xl gap-4 rounded-3xl border border-[var(--line)] bg-white p-4 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point) => {
            const Icon = point.icon;
            return (
              <article key={point.title} className="rounded-2xl bg-paper p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-soft text-indigo-deep">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-bold text-ink">{point.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{point.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[1.45fr_0.75fr]">
          <motion.div {...revealProps}>
            <SectionEyebrow>Service overview</SectionEyebrow>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
              What&apos;s Included
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-ink-muted">
              The exact scope can be adjusted according to property condition,
              available time, access, and any special requests discussed before
              the appointment.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-paper p-4 transition hover:border-indigo/30 hover:bg-white hover:shadow-md"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo" />
                  <span className="text-sm font-medium leading-6 text-ink-soft">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.aside {...revealProps} className="space-y-5">
            <div className="rounded-3xl border border-indigo-soft bg-indigo-soft p-6">
              <SectionEyebrow>Best suited for</SectionEyebrow>
              <div className="mt-4 space-y-3">
                {service.idealFor.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 fill-indigo text-indigo" />
                    <span className="text-sm font-medium leading-6 text-ink-soft">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-ink p-6 text-white shadow-xl">
              <HeartHandshake className="h-8 w-8 text-mint" />
              <h3 className="mt-5 text-xl font-bold">Need a custom plan?</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                Share your property type, location, preferred date, and any
                special requirements. Our team can recommend a suitable option.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-mint transition hover:text-white"
              >
                Contact our team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div {...revealProps} className="text-center">
            <SectionEyebrow>Simple booking journey</SectionEyebrow>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
              How This Service Works
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <motion.article
                key={step}
                {...revealProps}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : index * 0.05,
                }}
                className="relative rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-5 text-sm font-semibold leading-6 text-ink-soft">
                  {step}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div {...revealProps} className="text-center">
            <SectionEyebrow>Explore everything we offer</SectionEyebrow>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
              All Cleaning and Support Services
            </h2>
            <p className="mx-auto mt-4 max-w-3xl leading-7 text-ink-muted">
              Compare our services below and open any option to review its
              included tasks, ideal use cases, and booking information.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {allServices.map((item, index) => (
              <ServiceCard
                key={item.slug}
                service={item}
                active={item.slug === service.slug}
                index={index}
                reducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
            <motion.div {...revealProps} className="rounded-[2rem] bg-ink p-8 text-white md:p-10">
              <MapPin className="h-8 w-8 text-mint" />
              <h2 className="mt-5 font-display text-3xl font-bold">
                Serving Homes and Businesses Across Dubai
              </h2>
              <p className="mt-5 leading-7 text-ink-muted">
                Service availability depends on your location, required service,
                property size, booking date, and team schedule. Share your area
                when requesting a quotation or booking.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 font-bold text-mint transition hover:text-white"
              >
                Confirm service availability
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div {...revealProps} className="rounded-[2rem] border border-[var(--line)] bg-white p-8 md:p-10">
              <SectionEyebrow>Why customers choose us</SectionEyebrow>
              <h2 className="font-display text-3xl font-bold text-ink">
                Flexible Service Without Unnecessary Complexity
              </h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  ["Clear booking options", "Choose a service, package, or custom request."],
                  ["Residential and commercial", "Support for homes, offices, and managed properties."],
                  ["One-time or recurring", "Select the schedule that fits your needs."],
                  ["Personalized quotations", "Complex requirements can be reviewed individually."],
                ].map(([title, text]) => (
                  <article key={title} className="rounded-2xl bg-paper p-5">
                    <Gem className="h-5 w-5 text-indigo" />
                    <h3 className="mt-4 font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">{text}</p>
                  </article>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-10 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className={`relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br ${service.accent} px-6 py-12 text-center shadow-2xl sm:px-10 md:py-16`}>
            <ServiceIcon className="absolute -bottom-14 -right-10 h-64 w-64 rotate-12 text-white/[0.07]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                Ready to Arrange {service.title}?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
                Select your preferred service, provide your address and
                schedule, or request a personalized quotation for more detailed
                requirements.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-ink shadow-lg transition hover:-translate-y-0.5 hover:bg-paper"
                >
                  Book This Service
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ service, active, index, reducedMotion }) {
  const Icon = service.icon;
  const targetPath = `/services/${service.slug}`;

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0 : 0.4,
        delay: reducedMotion ? 0 : Math.min(index * 0.04, 0.2),
      }}
      className={[
        "group overflow-hidden rounded-3xl border bg-white transition",
        active
          ? "border-mint shadow-xl shadow-indigo/10"
          : "border-[var(--line)] hover:-translate-y-1 hover:border-indigo/30 hover:shadow-xl",
      ].join(" ")}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} — cleaning services in Dubai`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
        <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
          <Icon className="h-5 w-5" />
        </div>
        {active && (
          <span className="absolute right-4 top-4 rounded-full bg-indigo px-3 py-1 text-xs font-bold text-white">
            Viewing now
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-ink">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {service.shortIntro}
        </p>
        <Link
          to={targetPath}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-deep transition group-hover:text-indigo-deep"
          aria-current={active ? "page" : undefined}
        >
          View service details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}

function SectionEyebrow({ children }) {
  return (
    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.22em] text-indigo-deep">
      {children}
    </span>
  );
}

function UnknownService({ services }) {
  // Numbered editorial service directory (guide §3.3) — NOT a card grid.
  const directoryServices = services.map((s, i) => ({
    number: String(i + 1).padStart(2, "0"),
    title: s.title,
    benefit: s.shortIntro || s.subtitle || s.description,
    href: canonicalServicePaths[s.slug],
    image: s.image,
    imageAlt: s.title,
  }));

  return (
    <div className="min-h-screen bg-paper pb-20 pt-28 text-ink sm:pt-32">
      <Helmet>
        <title>Cleaning Services in Dubai — Full Directory | Byt</title>
        <meta name="description" content="Explore cleaning services in Dubai — deep cleaning, carpet cleaning, sofa cleaning, maid services and commercial cleaning. Compare and book online." />
      </Helmet>

      <section className="container mx-auto max-w-[1320px] px-6 sm:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow text-coral">Services directory</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Professional cleaning &amp; household services in Dubai.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            One team, a full range of services. Browse the directory below to
            find the option that fits your home, business, property, or family —
            each links to its own detail page with scope, process, and pricing.
          </p>
          <div className="mt-8">
            <PrimaryButton to="/request-a-quote" variant="coral" withArrow>
              Request a free quote
            </PrimaryButton>
          </div>
        </div>
      </section>

      {/* Numbered editorial service directory — hover reveals image stage */}
      <section className="container mx-auto max-w-[1320px] px-6 pt-16 sm:px-8 sm:pt-20">
      <SeoContentSection
        eyebrow="Cleaning services in Dubai"
        title="Every cleaning service your Dubai home or business needs"
        intro="Byt Cleaning Services is a full-service cleaning company in Dubai: one team covering deep cleaning, maid services, home cleaning, commercial cleaning, sofa and carpet cleaning, move-out cleaning and babysitting — bookable individually or in any combination."
        paragraphs={[
          "Dubai households rarely need just one cleaning service. The same family books a deep clean each spring, a weekly maid for maintenance, sofa cleaning when the living room needs it, and a move-out clean at the end of a tenancy. Businesses need office cleaning plus periodic deep cleaning of carpets and washrooms. Because one cleaning company handles all of them, standards stay consistent — the same vetting, the same products, the same supervisors — and bundling services into single visits keeps the effective cost down.",
          "Start with the service that matches your situation now, then combine: new-to-Dubai households typically begin with a deep clean and move to recurring maid service; families with children combine maids with our babysitting service; hosts of holiday homes use turnover cleans plus furniture cleaning; and tenants arrange move-out deep cleaning weeks before handover."
        ]}
        subsections={[
          {
            heading: "Deep cleaning services — the periodic reset",
            body: [
              "Professional deep cleaning in Dubai covers what regular cleaning cannot: inside kitchen appliances and cabinets, grout lines, wardrobes, skirting boards, window tracks, AC vents and behind furniture. It is booked before moving day, after renovations, before family events, and every 3-6 months as a seasonal reset. Deep cleaning in Dubai Marina and waterfront towers focuses extra on humidity-driven scale and mould; inland, dust removal dominates."
            ]
          },
          {
            heading: "Maid services and housekeeping — recurring maintenance",
            body: [
              "Hourly maids, part-time housemaids and full-day housekeeping keep homes clean week after week with the same trained housekeeper: kitchen, bathrooms, bedrooms, floors, laundry and ironing built into the visit. Most Dubai families choose weekly or fortnightly visits after an initial deep clean establishes the baseline."
            ]
          },
          {
            heading: "Sofa, carpet and furniture cleaning",
            body: [
              "Dubai's dust settles deepest into upholstery and carpets. Professional sofa cleaning, carpet shampooing, steam extraction, mattress sanitising and curtain cleaning restore furniture, extend its life and improve indoor air — particularly for allergy sufferers. Fabric and leather sofas each get their own method and products."
            ]
          },
          {
            heading: "Commercial and specialty cleaning services",
            body: [
              "Offices, retail units, restaurants, clinics and gyms across Dubai book daily or periodic commercial cleaning outside business hours, covering workstations, kitchenettes, washrooms and floors. Move-in and move-out cleaning restores properties to landlord handover standard to protect deposits, and vetted babysitting services cover hourly childcare for evenings, weekends and school holidays."
            ]
          },
          {
            heading: "Deep cleaning in Dubai Marina — our dedicated waterfront service",
            body: [
              "Dubai Marina deserves its own page, and it has one. The neighbourhood's sea air accelerates limescale and mould in bathrooms, promenade dust settles daily into window tracks and AC vents, and its short-let apartments need full turnover resets between every guest stay. Our dedicated deep cleaning service for Dubai Marina covers all of it — apartment deep cleans, holiday-home turnovers and handover-ready end-of-tenancy cleans for every tower along the water and the JBR beachfront."
            ]
          },
          {
            heading: "Choosing a cleaning company in Dubai you can trust",
            body: [
              "The cleaning market in Dubai is enormous, and standards vary just as widely. Three things separate a professional cleaning company from a listing: vetting (identity and visa verification, reference checks and practical assessments for every cleaner, maid and babysitter), transparency (a written price confirmed before the visit, with no post-hoc additions), and accountability (supervised teams, insured visits and repeat-clean support when something falls short). Byt Cleaning Services was built on those three principles, which is why families across Dubai book us for their homes, and businesses book us for their premises — and why our clients stay for years rather than switching between providers."
            ]
          },
          {
            heading: "Booking and scheduling — how it works",
            body: [
              "Every service follows the same three steps. Choose your service and hours on its page — the full price is calculated and confirmed before you commit. Add to cart and book online, or call and WhatsApp +971 55 373 0702 if you prefer to talk it through. Your cleaner or crew then arrives at the booked date with everything needed — professional products and equipment included — and works to the checklist agreed in your booking. Standard bookings are typically confirmed within 24 hours, and same-day service is often available for maids and house cleaning across Dubai."
            ]
          }
        ]}
        faqs={[
          { q: "Can I book more than one cleaning service at once?", a: "Yes — most clients do. Deep cleaning plus sofa cleaning, or maid services plus babysitting, are the most common combinations, and bundling into a single visit reduces the effective cost of each." },
          { q: "Which cleaning service should I book first?", a: "If the home has not been professionally cleaned in over six months, book a deep clean first, then keep it maintained with recurring maid visits. If it is already well maintained, start with maid service directly." },
          { q: "Do you serve all areas of Dubai?", a: "Yes — every community from Dubai Marina and JBR to Downtown, Business Bay, JLT, JVC, Palm Jumeirah, Arabian Ranches, Dubai Hills, Al Barsha, Mirdif and beyond." },
          { q: "Is there one cleaning company for home and office?", a: "Yes — we are structured for both: home cleaning and maid services for households, and commercial cleaning contracts for offices, retail and clinics." },
          { q: "How fast can a cleaning service start?", a: "Standard bookings are typically confirmed within 24 hours, subject to crew availability in your area. Same-day service is often possible for maids and house cleaning — call or WhatsApp +971 55 373 0702 to check." }
        ]}
      />

        <ServiceIndex services={directoryServices} />
      </section>

      {/* "Help me choose" decision strip (guide §3.3) */}
      <section className="mt-20 bg-mint-soft py-16 sm:py-20">
        <div className="container mx-auto max-w-[1320px] px-6 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-indigo">Not sure which to pick?</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Tell us your space — we recommend the right service.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Send your property type, location, and what you need, and our
                team will suggest a suitable scope and schedule.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryButton to="/request-a-quote" variant="violet" withArrow>
                Get a recommendation
              </PrimaryButton>
              <PrimaryButton to="/contact-us" variant="outline">
                Talk to our team
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
