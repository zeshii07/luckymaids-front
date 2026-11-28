import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  CheckCircle,
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  CalendarCheck,
  Droplets,
  Sparkles,
  Waves,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import ServiceIntro from "../../components/ServiceIntro";
import RelatedServices from "../../components/RelatedServices";
import SeoContentSection from "../../components/SeoContentSection";

const MARINA_PAGE_URL = "https://bytcleaners.wuaze.com/deep-cleaning-dubai-marina";

// Local-business style schema for the Marina deep cleaning service page.
const MARINA_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${MARINA_PAGE_URL}#service`,
      serviceType: "Deep Cleaning Services in Dubai Marina",
      provider: {
        "@type": "ProfessionalService",
        name: "Byt Cleaning Services",
        url: "https://bytcleaners.wuaze.com",
        telephone: "+971553730702",
        email: "bytalhryacleaning@gmail.com",
        sameAs: [
          "https://www.facebook.com/profile.php?id=61554714815573",
          "https://maps.app.goo.gl/23vYHUNGNGah5Wjz5",
        ],
      },
      areaServed: {
        "@type": "Place",
        name: "Dubai Marina, Dubai, United Arab Emirates",
      },
      description:
        "Deep cleaning services in Dubai Marina — apartment deep cleaning, villa cleaning, holiday-home turnover cleans and handover-ready end-of-tenancy cleaning for towers across Dubai Marina and JBR.",
    },
    {
      "@type": "FAQPage",
      "@id": `${MARINA_PAGE_URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does deep cleaning in Dubai Marina cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Deep cleaning in Dubai Marina is priced by apartment size, condition and hours booked. Market benchmarks run from roughly AED 350-550 for studios, AED 450-700 for one-bedroom Marina apartments, and higher for larger units and holiday homes. We confirm the full price before you book, with no hidden charges.",
          },
        },
        {
          "@type": "Question",
          name: "Do you clean holiday homes and Airbnb apartments in Dubai Marina?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Marina holiday homes are one of our specialities — full turnover deep cleans between guest stays, with bedrooms reset to hotel standard, bathrooms descaled and sanitised, and the kitchen photo-ready for every check-in.",
          },
        },
        {
          "@type": "Question",
          name: "Can you clean my Marina apartment before handover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our move-out deep cleaning meets landlord and Ejari handover standards: inside appliances, wardrobes, AC vents, window tracks, grout and balconies all restored to handover condition before your inspection.",
          },
        },
        {
          "@type": "Question",
          name: "Which Marina towers do you serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All of them — every tower from Marina Gate and Marina Crown to the tallest residences along the water and the JBR beachfront, with easy access arrangements for parking and service lifts.",
          },
        },
      ],
    },
  ],
};

export default function DeepCleaningMarina() {
  const { addToCart } = useCart();
  const [hours, setHours] = useState(3);
  const [crew, setCrew] = useState(1);
  const [added, setAdded] = useState(false);

  const getRate = (h) => {
    if (h === 2) return 40;
    if (h > 2 && h < 4) return 38;
    return 35;
  };

  const ratePerHour = getRate(hours);
  const totalAmount = hours * crew * ratePerHour;

  const handleAddToCart = () => {
    addToCart({
      service: "Deep Cleaning — Dubai Marina",
      hours,
      crew,
      ratePerHour,
      totalAmount,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const scrollToPicker = () =>
    document
      .getElementById("booking-picker")
      .scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="pt-20 pb-32 bg-white min-h-screen">
      <Helmet>
        <title>Deep Cleaning Dubai Marina | Byt Cleaning Services</title>
        <meta
          name="description"
          content="Deep cleaning services in Dubai Marina — apartment and holiday-home deep cleaning for every Marina tower and JBR. Handover-ready cleans. Book online today."
        />
        <script type="application/ld+json">
          {JSON.stringify(MARINA_SCHEMA)}
        </script>
      </Helmet>

      <div className="relative h-[400px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85"
          alt="Deep cleaning services in Dubai Marina — waterfront apartment towers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/deep-cleaning-services-dubai"
              className="mb-4 inline-flex items-center rounded-full border border-white/40 bg-black/10 px-4 py-2 font-semibold text-white backdrop-blur transition hover:bg-black/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Deep Cleaning
            </Link>
            <h1 className="mb-2 font-display text-4xl font-bold text-white drop-shadow-sm md:text-6xl">
              Deep Cleaning in Dubai Marina
            </h1>
            <p className="mb-6 text-xl text-white drop-shadow-sm">
              Waterfront apartments, holiday homes and handover-ready cleans
              across every Marina tower.
            </p>
            <button
              onClick={scrollToPicker}
              className="flex items-center bg-indigo-500 text-white px-6 py-3 rounded-full hover:bg-indigo-600 transition shadow-lg font-bold"
            >
              <CalendarCheck className="w-5 h-5 mr-2" /> Book Now
            </button>
          </motion.div>
        </div>
      </div>

      <ServiceIntro
        title="Deep Cleaning Services in Dubai Marina"
        description="Deep cleaning services in Dubai Marina tackle the two challenges that define waterfront living: fine dust from the promenade and humidity from the sea. Tower apartments and holiday homes across the Marina and JBR collect scale in bathrooms, salt-holding dust on balconies and window tracks, and grime in kitchens — faster than inland homes. Our Marina deep cleaning crews work to a fixed room-by-room checklist that covers inside appliances, grout, wardrobes, AC vents, glass and balconies, restoring every apartment to a genuinely deep-cleaned standard for residents, hosts and tenants preparing for handover."
        cards={[
          {
            icon: Waves,
            title: "Built for waterfront homes",
            desc: "Humidity-aware deep cleaning that descales bathrooms and tackles salt-and-dust balconies in Marina towers.",
          },
          {
            icon: Sparkles,
            title: "Room-by-room checklist",
            desc: "Fixed scope: kitchen appliances inside and out, grout, wardrobes, AC vents, window tracks and floors.",
          },
          {
            icon: Droplets,
            title: "Holiday-home ready",
            desc: "Turnover deep cleans that keep Airbnb and short-let Marina apartments five-star for every check-in.",
          },
        ]}
      />

      <div className="container mx-auto px-6 max-w-6xl mt-16 grid md:grid-cols-3 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2"
        >
          <h2 className="text-3xl font-display font-bold text-ink-soft mb-6">
            Why Marina apartments need specialist deep cleaning
          </h2>
          <p className="text-ink-muted mb-8 leading-relaxed">
            Dubai Marina is one of the most demanding cleaning environments in
            the city: sea air carries salt and moisture that accelerates
            limescale in bathrooms and kitchens, promenade dust settles daily
            into window tracks and AC vents, and high-rise glazing means every
            surface collects a fine film that ordinary cleaning leaves behind.
            Add short-let turnover schedules and end-of-tenancy handovers, and
            Marina residents need a cleaning company that understands exactly
            how these towers behave through the year.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {[
              "Kitchen degreasing and appliance interiors",
              "Bathroom and grout descaling",
              "AC vents and filters dusted and washed",
              "Window tracks and balcony washing",
              "Inside wardrobes and cabinets",
              "Handover-ready end-of-tenancy standard",
            ].map((f, i) => (
              <div key={i} className="flex items-start bg-indigo-50 p-4 rounded-xl">
                <CheckCircle className="w-6 h-6 text-indigo-500 mr-3 flex-shrink-0 mt-1" />
                <span className="text-ink-soft">{f}</span>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-display font-bold text-ink-soft mb-4">
            Serving every tower in the Marina and JBR
          </h3>
          <p className="text-ink-muted leading-relaxed">
            Our crews clean across the full sweep of the Marina — from Marina
            Gate, Marina Crown and the Marina Quays to the tallest towers
            along the water, and the beachfront residences of JBR and the
            surrounding streets. We handle tower access, service lifts and
            parking arrangements as part of the booking, so your deep clean
            happens on schedule without building-management friction.
          </p>
        </motion.div>

        <motion.div
          id="booking-picker"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8 scroll-mt-24"
        >
          <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 sticky top-24">
            <h3 className="text-2xl font-bold text-ink-soft mb-6">
              Book Marina Deep Cleaning
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-ink-soft mb-2">
                Hours (Min 2, Max 8)
              </label>
              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-[var(--line)]">
                <button
                  onClick={() => setHours(Math.max(2, hours - 1))}
                  className="p-2 rounded-lg bg-[var(--line)] hover:bg-[var(--line)] transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-bold text-ink-soft">
                  {hours} Hours
                </span>
                <button
                  onClick={() => setHours(Math.min(8, hours + 1))}
                  className="p-2 rounded-lg bg-[var(--line)] hover:bg-[var(--line)] transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-ink-soft mb-2">
                Cleaners (Min 1, Max 10)
              </label>
              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-[var(--line)]">
                <button
                  onClick={() => setCrew(Math.max(1, crew - 1))}
                  className="p-2 rounded-lg bg-[var(--line)] hover:bg-[var(--line)] transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-bold text-ink-soft">
                  {crew} Cleaner{crew > 1 ? "s" : ""}
                </span>
                <button
                  onClick={() => setCrew(Math.min(10, crew + 1))}
                  className="p-2 rounded-lg bg-[var(--line)] hover:bg-[var(--line)] transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl mb-6 text-sm text-ink-muted space-y-1">
              <p>
                Rate:{" "}
                <span className="font-bold text-indigo-600">
                  {ratePerHour} AED/hour
                </span>
              </p>
              <p>
                Calculation: {hours}h × {crew} crew × {ratePerHour} AED
              </p>
              <p className="text-lg font-bold text-ink-soft mt-2 pt-2 border-t border-[var(--line)]">
                Total: {totalAmount} AED
              </p>
            </div>

            <button
              onClick={handleAddToCart}
              className={`w-full flex items-center justify-center py-4 rounded-xl transition font-bold text-lg shadow-lg ${added ? "bg-green-500 text-white" : "bg-indigo-500 text-white hover:bg-indigo-600"}`}
            >
              {added ? (
                "Added to Cart!"
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      <SeoContentSection
        eyebrow="Deep cleaning Dubai Marina"
        title="Deep cleaning services in Dubai Marina — apartments, holiday homes and handovers"
        intro="Dubai Marina's towers, holiday apartments and beachfront homes clean differently from the rest of the city. Here is what deep cleaning in Dubai Marina includes, how it is priced, and how residents, hosts and tenants use it year-round."
        paragraphs={[
          "Deep cleaning in Dubai Marina is a service shaped by its address. The Marina's sea air accelerates limescale and mould in bathrooms and kitchens; promenade dust settles daily into window tracks, AC vents and balconies; and the neighbourhood's high turnover — short lets, holiday homes, annual tenancy changes — means apartments regularly need full resets rather than touch-ups. A Marina deep clean is built for exactly that: a room-by-room restoration that returns the apartment to the condition it deserves, whether you live in it, rent it out, or are handing it back.",
          "Byt Cleaning Services runs dedicated deep cleaning crews across the Marina and JBR, working to a fixed checklist your cleaner follows floor by floor — kitchen appliances degreased inside and out, bathroom scale and grout restored, wardrobes and AC vents cleaned, window tracks and balconies washed, and every floor vacuumed and mopped edge to edge."
        ]}
        subsections={[
          {
            heading: "What a Marina deep clean includes",
            body: [
              "The full room-by-room scope for apartments and holiday homes in Dubai Marina:"
            ],
            bullets: [
              "Kitchen deep cleaning: degreasing of hobs, extractors and filters, inside-and-out cleaning of cabinets, oven and microwave interiors, fridge emptied and cleaned, counters, backsplash and sink descaled",
              "Bathroom deep cleaning: limescale removal from glass, tiles and taps — the Marina's humidity makes this the highest-impact task of all — grout scrubbing, toilet sanitisation, mirrors and exhaust vents",
              "Bedrooms and living areas: high dusting of ceilings, cornices, light fittings and fans, wardrobes inside and out, under-bed cleaning, upholstery vacuuming",
              "Windows, tracks and balconies: window tracks vacuumed and washed, sills and interior glass cleaned, balcony floors swept and washed — where Marina dust and salt collect most",
              "AC vents and accessible filters: dusted and washed, reducing the dust that recirculates through tower apartments all year",
              "Floors: every floor vacuumed and mopped edge to edge, including the corners and edges daily cleaning misses"
            ]
          },
          {
            heading: "How much does deep cleaning in Dubai Marina cost?",
            body: [
              "Marina deep cleaning is priced like deep cleaning across Dubai: by apartment size, condition and hours. As market benchmarks, studio deep cleans across Dubai typically run around AED 350-550, one-bedroom apartments AED 450-700, and larger Marina apartments and holiday homes higher — with holiday-home turnovers quoted per visit based on size and turnover frequency. Our bookings confirm the full price upfront: choose hours and cleaners, see the total, and add extras like sofa shampooing or carpet cleaning only if your apartment needs them."
            ]
          },
          {
            heading: "Holiday homes and short-let turnovers in the Marina",
            body: [
              "The Marina is Dubai's short-let heartland, and turnover cleaning is its own discipline. Between guest stays our crews reset the entire apartment: bedrooms to hotel standard with linens fresh, bathrooms descaled and sanitised, kitchens degreased and photo-ready, floors and glass spotless for the listing photos your next guest books from. Hosts who use our turnover deep cleans consistently protect their review scores — and their ranking among Marina listings — with a fixed standard applied to every single check-in."
            ]
          },
          {
            heading: "Move-out and handover cleaning in Dubai Marina",
            body: [
              "Marina tenants face the same landlord and Ejari handover inspections as the rest of Dubai, with one addition: humidity-driven scale that builds faster in waterfront bathrooms. Our end-of-tenancy deep cleans restore the full inspection list — appliance interiors, wardrobe shelves, AC vents, window tracks, grout and balconies — and our repeat-clean promise covers anything an inspector flags after the clean. Book the clean after furniture removal and 1-2 days before your inspection date."
            ]
          },
          {
            heading: "How often should a Marina apartment be deep cleaned?",
            body: [
              "Every 3-4 months for occupied apartments — the Marina's dust and humidity arrive faster than inland — and between every guest stay for holiday homes. Add seasonal resets at the humidity peaks and before family visits or events. Between deep cleans, weekly or fortnightly maid service maintains the standard, with the same cleaners returning so your apartment's trouble spots are already known."
            ]
          }
        ]}
        faqs={[
          { q: "Do you clean holiday homes and Airbnb apartments in Dubai Marina?", a: "Yes — Marina holiday homes are one of our specialities, with full turnover deep cleans between guest stays: bedrooms reset to hotel standard, bathrooms descaled and sanitised, and the kitchen photo-ready for every check-in." },
          { q: "How much does deep cleaning in Dubai Marina cost?", a: "Pricing follows Dubai market benchmarks — roughly AED 350-550 for studios, AED 450-700 for one-bedroom apartments, higher for larger units and holiday homes — and we confirm your full price before you book, with no hidden charges." },
          { q: "Which Marina towers do you serve?", a: "All of them — every tower along the water from Marina Gate and Marina Crown to the JBR beachfront residences, with parking, service-lift and building-access arrangements handled as part of the booking." },
          { q: "Can you handle building access and service lifts in Marina towers?", a: "Yes — tower access is arranged when you book: security registration, service-lift bookings and parking are coordinated with your building management so the crew arrives on schedule." },
          { q: "Can you do a move-out deep clean for my Marina handover?", a: "Yes — end-of-tenancy deep cleaning to landlord and Ejari standards, with appliance interiors, wardrobes, AC vents, grout, window tracks and balconies all restored, plus our repeat-clean promise if your inspector flags anything." },
          { q: "How do I book deep cleaning in Dubai Marina?", a: "Use the booking picker on this page to add the service to your cart, or call and WhatsApp +971 55 373 0702. Standard bookings are typically confirmed within 24 hours, subject to crew availability in the Marina." }
        ]}
      />

      <RelatedServices
        intro="Complete your Marina cleaning plan with specialist services that pair naturally with a deep clean."
        services={[
          {
            title: "Deep Cleaning Services Dubai",
            description:
              "The full citywide deep cleaning service — room-by-room checklists for apartments, villas and offices across Dubai.",
            to: "/deep-cleaning-services-dubai",
            linkText: "See all deep cleaning services",
          },
          {
            title: "Maid Services Dubai",
            description:
              "Weekly or fortnightly housekeeping to maintain your Marina apartment between deep cleans, with the same trained cleaner each visit.",
            to: "/maid-services-dubai",
            linkText: "See maid services",
          },
          {
            title: "Sofa & Carpet Cleaning Dubai",
            description:
              "Fabric sofa cleaning, carpet shampooing and mattress steam cleaning for the furniture Marina dust settles into fastest.",
            to: "/furniture-cleaning-dubai",
            linkText: "See furniture cleaning",
          },
          {
            title: "Move-In & Move-Out Cleaning",
            description:
              "Handover-ready end-of-tenancy cleaning for Marina tenants, built to landlord and Ejari inspection standards.",
            to: "/move-in-move-out-cleaning-dubai",
            linkText: "See move-out cleaning",
          },
        ]}
      />
    </div>
  );
}
