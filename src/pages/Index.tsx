import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Compass, Clock, Wallet, Star, CheckCircle2,
  Map, Zap, Shield, Globe, Mountain, Waves, TreePine, Landmark, X, Megaphone,
  Film, Trophy, Target, BookOpen, Mail, Users, MapPin, Clapperboard, Package
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const DESTINATIONS = [
  {
    name: "Manali",
    days: "3 days",
    budget: "₹12,500",
    tag: "Mountain Escape",
    items: [
      "Arrive Manali → Hadimba Temple → Mall Road dinner",
      "Solang Valley → snow activities → Café BoomBox",
      "Rohtang Pass drive → departure by Volvo overnight",
    ],
  },
  {
    name: "Goa",
    days: "4 days",
    budget: "₹15,800",
    tag: "Beach Getaway",
    items: [
      "Arrive Goa → Calangute beach → seafood at Ritz Classic",
      "Old Goa churches → Panjim market → Tito's Lane at night",
      "Dudhsagar Falls day trip → spice plantation tour",
      "Anjuna flea market → Vagator sunset → depart by flight",
    ],
  },
  {
    name: "Kerala",
    days: "5 days",
    budget: "₹22,000",
    tag: "Backwater Trails",
    items: [
      "Arrive Kochi → Fort Kochi walk → kathakali performance",
      "Munnar tea estates → Echo Point → Mattupetty Dam",
      "Alleppey houseboat → sunset backwater cruise",
      "Kovalam beach → Padmanabhaswamy temple → depart",
    ],
  },
  {
    name: "Rajasthan",
    days: "6 days",
    budget: "₹28,500",
    tag: "Desert & Heritage",
    items: [
      "Arrive Jaipur → Amber Fort → Hawa Mahal at dusk",
      "City Palace → Jantar Mantar → rooftop dinner",
      "Jodhpur → Mehrangarh Fort → blue city walk",
      "Jaisalmer Fort → Sam Sand Dunes camel safari",
    ],
  },
];

function useTypewriter(text: string, speed = 28, started = true) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!started) return;
    let i = 0;
    const tick = () => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) ref.current = setTimeout(tick, speed);
      else setDone(true);
    };
    ref.current = setTimeout(tick, speed);
    return () => { if (ref.current) clearTimeout(ref.current); };
  }, [text, started]);

  return { displayed, done };
}

function ItineraryRow({ text, delay, active }: { text: string; delay: number; active: boolean }) {
  const [started, setStarted] = useState(false);
  const { displayed } = useTypewriter(text, 22, started);

  useEffect(() => {
    if (!active) { setStarted(false); return; }
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [active, delay]);

  return (
    <div className="flex items-start gap-3 px-4 py-3 border-b border-border last:border-0">
      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-[0.4rem] flex-shrink-0" />
      <span className="text-sm text-muted-foreground min-h-[1.25rem] leading-snug">
        {displayed}
        {started && displayed.length < text.length && (
          <span className="inline-block w-px h-3.5 bg-primary ml-0.5 align-middle animate-pulse" />
        )}
      </span>
    </div>
  );
}

const features = [
  {
    icon: Compass,
    title: "Itineraries that feel local",
    desc: "No generic tourist lists. Plans built on how people actually travel — with real timing, real costs, and honest suggestions.",
  },
  {
    icon: Clock,
    title: "Hour-by-hour schedules",
    desc: "Every hour accounted for. Transport gaps, meal breaks, and rest time built in — not an afterthought.",
  },
  {
    icon: Wallet,
    title: "Budget-first planning",
    desc: "Your budget shapes the plan from the start. Transparent cost breakdowns with no hidden surprises.",
  },
];

const steps = [
  { num: "01", title: "Tell us how you travel", desc: "Style, budget, dates, and who's coming. Takes about two minutes." },
  { num: "02", title: "We build the plan", desc: "AI cross-references transport, timings, costs, and local knowledge." },
  { num: "03", title: "Travel with confidence", desc: "Download your itinerary and go. Edit anytime from your dashboard." },
];

const testimonials = [
  { name: "Priya S.", place: "Manali, 3 days", text: "Every tip felt like it came from a friend who actually lives there. I didn't second-guess a single thing." },
  { name: "Rahul M.", place: "Goa weekend", text: "Saved me hours of research. The budget breakdown was honest — I actually spent less than planned." },
  { name: "Ananya K.", place: "Kerala, 5 days", text: "We had elderly parents with us. The pacing was thoughtful in a way I didn't expect from any tool." },
];

const destinations = [
  { name: "Manali", tag: "Mountain Escape", Icon: Mountain, seed: "manali-mountains-snow" },
  { name: "Goa", tag: "Beach Getaway", Icon: Waves, seed: "goa-beach-ocean" },
  { name: "Kerala", tag: "Backwater Trails", Icon: TreePine, seed: "kerala-backwaters-green" },
  { name: "Rajasthan", tag: "Desert & Heritage", Icon: Landmark, seed: "rajasthan-palace-desert" },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const Index = () => {
  const { settings: hs } = useSiteSettings("home");
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const heroHeadline = hs.hero_headline || "Plan trips that feel real.";
  const heroSubheadline = hs.hero_subheadline || "Budget-aware itineraries written like a local friend planned your trip — not a travel brochure.";
  const ctaPrimary = hs.cta_primary_text || "Plan my trip";
  const ctaSecondary = hs.cta_secondary_text || "See destinations";
  const announcementBannerActive = hs.announcement_banner_active === true || hs.announcement_banner_active === "true";
  const announcementBannerText = hs.announcement_banner || "";

  const [activeIdx, setActiveIdx] = useState(0);
  const [cardKey, setCardKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveIdx(i => (i + 1) % DESTINATIONS.length);
      setCardKey(k => k + 1);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { value: hs.stats_trips || "50K+", label: "Trips planned" },
    { value: hs.stats_rating || "4.9", label: "User rating" },
    { value: hs.stats_generation_time || "60s", label: "Avg. generation" },
    { value: "Free", label: "To start" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Announcement Banner */}
      {announcementBannerActive && announcementBannerText && !bannerDismissed && (
        <div className="flex items-center justify-center gap-3 px-4 py-2.5 text-white text-xs font-medium bg-foreground mt-14">
          <Megaphone className="w-3.5 h-3.5 opacity-70 flex-shrink-0" />
          <span className="text-center">{announcementBannerText}</span>
          <button onClick={() => setBannerDismissed(true)} className="ml-1 opacity-60 hover:opacity-100 transition-opacity flex-shrink-0" aria-label="Dismiss">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── Hero ── */}
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(hsl(220, 13%, 87%) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
      <section className="relative px-4 sm:px-6 max-w-6xl mx-auto pt-14 lg:pt-0 pb-16 sm:pb-24 lg:min-h-screen lg:flex lg:items-center">

        {/* Two-col on desktop, single col on mobile */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center w-full">

          {/* Left — text: full viewport height on mobile, auto on desktop */}
          <div className="min-h-[calc(100svh-56px)] lg:min-h-0 flex flex-col justify-center pt-4 lg:pt-0 lg:justify-start">
            <motion.h1
              {...fade(0)}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-foreground leading-[1.12] mb-5"
            >
              {heroHeadline}
            </motion.h1>

            <motion.p
              {...fade(0.08)}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md font-normal"
            >
              {heroSubheadline}
            </motion.p>

            <motion.div {...fade(0.14)} className="flex flex-row items-center gap-2 mb-10 lg:mb-12">
              <Link to="/plan">
                <button className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 group whitespace-nowrap">
                  {ctaPrimary}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>
              <Link to="/destinations">
                <button className="btn-ghost-glass text-sm px-5 py-2.5 whitespace-nowrap">
                  {ctaSecondary}
                </button>
              </Link>
            </motion.div>

            {/* Stats — hidden on mobile, row on desktop */}
            <motion.div
              {...fade(0.2)}
              className="hidden sm:flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-foreground tracking-tight">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right — animated card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 lg:mt-0 w-full pb-16 lg:pb-0"
          >
            {/* Destination pills */}
            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              {DESTINATIONS.map((d, i) => (
                <button
                  key={d.name}
                  onClick={() => { setActiveIdx(i); setCardKey(k => k + 1); }}
                  className="text-xs px-3 py-1 rounded-full border transition-all duration-200 font-medium"
                  style={{
                    background: i === activeIdx ? "hsl(var(--primary))" : "transparent",
                    borderColor: i === activeIdx ? "hsl(var(--primary))" : "hsl(var(--border))",
                    color: i === activeIdx ? "white" : "hsl(var(--muted-foreground))",
                  }}
                >
                  {d.name}
                </button>
              ))}
              <span className="text-xs text-muted-foreground flex items-center gap-1 ml-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse inline-block" />
                live
              </span>
            </div>

            {/* Card — full viewport height on mobile */}
            <AnimatePresence mode="wait">
              <motion.div
                key={cardKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="glass-intense overflow-hidden"
              >
                <div className="p-5 border-b border-border flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Map className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground truncate">
                        {DESTINATIONS[activeIdx].name} · {DESTINATIONS[activeIdx].days}
                      </div>
                      <div className="text-xs text-muted-foreground">{DESTINATIONS[activeIdx].tag}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-muted text-foreground flex-shrink-0">
                    {DESTINATIONS[activeIdx].budget}
                  </span>
                </div>

                <div>
                  {DESTINATIONS[activeIdx].items.map((item, i) => (
                    <ItineraryRow key={`${cardKey}-${i}`} text={item} delay={i * 600} active={true} />
                  ))}
                </div>

                <div className="lg:flex hidden px-5 py-3 flex-wrap items-center gap-4 text-xs text-muted-foreground border-t border-border">
                  <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-primary" /> AI-verified</span>
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-primary" /> Real-time</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-primary" /> ~60s</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>{/* end two-col grid */}
      </section>
      {/* bottom fade for dot grid */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>{/* end dot-grid wrapper */}

      {/* ── Ticker ── */}
      <div className="border-y border-border overflow-hidden py-3 bg-white">
        <div className="ticker-track">
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center">
              {["Manali", "Goa", "Kerala", "Rajasthan", "Ladakh", "Coorg", "Rishikesh", "Udaipur", "Andaman", "Hampi", "Spiti Valley", "Ooty"].map((dest) => (
                <span key={dest} className="flex items-center gap-3 px-5 text-sm text-muted-foreground font-medium whitespace-nowrap">
                  {dest}
                  <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── How it works ── */}
      <section className="border-t border-border py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeIn()} className="mb-10 sm:mb-14">
            <p className="section-label mb-3">How it works</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Three steps. One great trip.
            </h2>
          </motion.div>

          {/* Mobile: stacked with top border per item. Desktop: 3-col bordered grid */}
          <div className="flex flex-col sm:grid sm:grid-cols-3 border border-border rounded-xl overflow-hidden">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                {...fadeIn(i * 0.1)}
                className="bg-white p-6 sm:p-8 border-b sm:border-b-0 sm:border-r border-border last:border-0"
              >
                <span className="text-xs font-mono text-muted-foreground mb-4 block">{step.num}</span>
                <h3 className="text-base font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeIn()} className="mb-10 sm:mb-14">
            <p className="section-label mb-3">Why KroTravel</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Built differently.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-md">
              No sponsored listings. No promotional copy. Just plans that reflect how real travel works.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 gap-4 sm:gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              const isTall = i === 0;
              return (
                <motion.div
                  key={f.title}
                  {...fadeIn(i * 0.1)}
                  className={`prism-card p-6 sm:p-8 flex flex-col ${isTall ? "lg:row-span-2" : ""}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-5 flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  {isTall && (
                    <div className="mt-auto pt-6 border-t border-border">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Sample routes</p>
                      <div className="space-y-2.5">
                        {["Manali → Solang → Rohtang Pass", "Goa → Dudhsagar → Anjuna", "Kerala → Munnar → Alleppey"].map((route) => (
                          <div key={route} className="flex items-center gap-2.5 text-sm text-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {route}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Everything Included ── */}
      <section className="border-t border-border py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeIn()} className="mb-10 sm:mb-14">
            <p className="section-label mb-3">What's included</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Beyond itineraries.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-lg">
              Every account comes with a full suite of travel tools — not just a planner.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">

            {/* Creator Studio — wide */}
            <motion.div {...fadeIn(0)} className="col-span-2 prism-card p-6 flex gap-5 items-start">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Film className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground mb-1">Creator Studio</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Turn your trips into 30-second reels, before/after journals, and group cinematic stories.</p>
                <Link to="/creator-studio" className="inline-flex items-center gap-1 text-xs font-medium text-primary mt-3 hover:underline underline-offset-4">
                  Open Studio <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>

            {/* Travel Map */}
            <motion.div {...fadeIn(0.05)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Travel Map</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Interactive map of every trip you've planned, with a timeline view.</p>
              </div>
            </motion.div>

            {/* Trip Wrapped */}
            <motion.div {...fadeIn(0.08)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Clapperboard className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Trip Wrapped</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Spotify Wrapped for your travels. Auto-generated, shareable slides.</p>
              </div>
            </motion.div>

            {/* Passport Stamps */}
            <motion.div {...fadeIn(0.1)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Compass className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Passport Stamps</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Digital passport with a stamp for every destination you visit.</p>
              </div>
            </motion.div>

            {/* Travel Bingo */}
            <motion.div {...fadeIn(0.12)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Travel Bingo</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">25 travel experiences to tick off. Gamified bucket list.</p>
              </div>
            </motion.div>

            {/* Duo Travel */}
            <motion.div {...fadeIn(0.14)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Duo Travel</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Find a travel buddy. Post your plans, browse others.</p>
              </div>
            </motion.div>

            {/* Spend Tracker — wide */}
            <motion.div {...fadeIn(0.16)} className="col-span-2 prism-card p-6 flex gap-5 items-start">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground mb-1">Spend Tracker</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Log every expense by category — food, transport, stays, activities. See exactly where your money goes.</p>
                <Link to="/spend-tracker" className="inline-flex items-center gap-1 text-xs font-medium text-primary mt-3 hover:underline underline-offset-4">
                  Track expenses <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>

            {/* Yearbook */}
            <motion.div {...fadeIn(0.18)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Travel Yearbook</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Auto-generated PDF yearbook of all your trips, by year.</p>
              </div>
            </motion.div>

            {/* Postcard */}
            <motion.div {...fadeIn(0.2)} className="prism-card p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Postcard Generator</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Create vintage or modern postcards from trip photos. Download as PNG.</p>
              </div>
            </motion.div>

          </div>

          <motion.div {...fadeIn(0.22)} className="mt-6 flex justify-center">
            <Link to="/auth">
              <button className="btn-primary text-sm px-6 py-2.5 flex items-center gap-2 group">
                Get all features free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Destinations ── */}
      <section className="border-t border-border py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeIn()} className="flex items-end justify-between mb-8 sm:mb-10">
            <div>
              <p className="section-label mb-3">Destinations</p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                Where next?
              </h2>
            </div>
            <Link to="/destinations" className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 flex-shrink-0 ml-4">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {destinations.map((d, i) => (
              <motion.div key={d.name} {...fadeIn(i * 0.08)}>
                <Link to="/destinations">
                  <div className="dest-photo-card group cursor-pointer">
                    <img
                      src={`https://picsum.photos/seed/${d.seed}/${600 + i * 10}/${500 + i * 10}`}
                      alt={d.name}
                      loading="lazy"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${d.name.toLowerCase()}${i}/600/500`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="text-white font-semibold text-sm">{d.name}</div>
                      <div className="text-white/65 text-xs mt-0.5">{d.tag}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeIn()} className="mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              What travelers say.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fadeIn(i * 0.1)} className="prism-card p-5 sm:p-7">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-current text-primary" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-foreground block">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.place}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...fadeIn()}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-8"
          >
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground mb-2">
                Your next trip starts here.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Free to start. No credit card needed.
              </p>
            </div>
            <Link to="/plan" className="flex-shrink-0">
              <button className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 group w-full sm:w-auto justify-center">
                Plan my trip
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </motion.div>

          <div className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-border grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 sm:gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-primary" /> Private & secure</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> No spam, ever</span>
            <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-primary" /> AI-crafted plans</span>
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-primary" /> India-focused</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
