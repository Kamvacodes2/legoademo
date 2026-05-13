import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, Fragment } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  Star,
  Phone,
  MapPin,
  Sparkles,
  BadgeCheck,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

import { landingImages } from "@/assets/landing";
import { siteBrief } from "@/config/site.brief";
import { SiteIcon, siteIcons } from "@/config/site-icons";
import { splitBoldSegments, TitleEmphasis } from "@/config/site-typography";

export const Route = createFileRoute("/")({
  component: Landing,
});

/* ------------------- Loader ------------------- */
function Loader({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              className="relative h-16 w-16"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute inset-0 rounded-full border-2 border-emerald/20" />
              <span className="absolute inset-0 rounded-full border-t-2 border-emerald" />
            </motion.div>
            <motion.p
              className="font-display text-sm tracking-[0.4em] text-white/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {siteBrief.brand.loaderMonogram}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------- Navbar ------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = siteBrief.navLinks;
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
      className={`fixed left-1/2 top-4 z-50 w-[min(96%,1200px)] -translate-x-1/2 rounded-2xl transition-all duration-500 ${
        scrolled ? "glass-dark shadow-luxe" : "glass-dark"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-3 md:px-7 md:py-4">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-emerald shadow-emerald">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-base font-semibold text-white">{siteBrief.brand.name}</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">{siteBrief.brand.navTagline}</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm text-white/75 transition hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-emerald-glow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={siteBrief.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-emerald px-5 py-2.5 text-sm font-medium text-white shadow-emerald transition hover:scale-[1.03]"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 border-t border-white/10 px-5 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-white/80 transition hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteBrief.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-emerald px-5 py-3 text-sm font-medium text-white"
              >
                <MessageCircle className="h-4 w-4" /> {siteBrief.hero.primaryCtaLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ------------------- Hero ------------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-charcoal">
      {/* Background image w/ subtle ken-burns */}
      <motion.div
        style={{ y }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={landingImages.heroBackground}
          alt={siteBrief.hero.heroImageAlt}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </motion.div>

      {/* Floating accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute left-[10%] top-[20%] h-32 w-32 rounded-full bg-emerald/20 blur-3xl" />
        <div
          className="animate-float absolute right-[8%] bottom-[15%] h-48 w-48 rounded-full bg-emerald-glow/15 blur-3xl"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-24"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" />
          {siteBrief.hero.kicker}
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="text-balance max-w-4xl font-display text-5xl font-medium leading-[1.05] text-white md:text-7xl lg:text-[5.5rem]"
        >
          {siteBrief.hero.headlineStart}
          <span className="gradient-text italic">{siteBrief.hero.headlineEmphasis}</span>
          {siteBrief.hero.headlineEnd}
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
        >
          {splitBoldSegments(siteBrief.hero.subhead)}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.45, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={siteBrief.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-emerald px-7 py-4 text-sm font-medium text-white shadow-emerald transition-all hover:scale-[1.03] hover:shadow-[0_30px_70px_-15px_oklch(0.55_0.13_160_/_0.6)] md:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            {siteBrief.hero.primaryCtaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={siteBrief.hero.secondaryCtaHref}
            className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10 md:text-base"
          >
            {siteBrief.hero.secondaryCtaLabel}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/60"
        >
          {siteBrief.hero.trustStrip.map((row) => (
            <div key={row.text} className="flex items-center gap-2">
              {row.showStars ? (
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-emerald-glow text-emerald-glow" />
                  ))}
                </div>
              ) : (
                <SiteIcon name={row.icon} className="h-4 w-4 text-emerald-glow" />
              )}
              <span>{row.text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/30 p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1 rounded-full bg-white/70"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------- Trust Stats ------------------- */
function TrustSection() {
  const stats = siteBrief.trustSection.stats.map((s) => ({
    Icon: siteIcons[s.icon],
    value: s.value,
    label: s.label,
  }));
  return (
    <section className="relative -mt-20 z-20 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-3 rounded-3xl glass shadow-luxe p-4 md:grid-cols-4 md:gap-4 md:p-6"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group flex flex-col items-start gap-3 rounded-2xl bg-white/80 p-5 transition hover:bg-white hover:shadow-card md:p-6"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald/10 text-emerald transition group-hover:scale-110">
                <s.Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-charcoal md:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------- Section Header ------------------- */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <p className="mb-4 text-xs uppercase tracking-[0.3em] text-emerald">{eyebrow}</p>
      <h2 className="text-balance font-display text-4xl font-medium leading-tight text-charcoal md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>}
    </motion.div>
  );
}

/* ------------------- Before / After Slider ------------------- */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, next)));
  };

  return (
    <section id="before-after" className="bg-secondary/50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={siteBrief.beforeAfter.eyebrow}
          title={
            <TitleEmphasis
              before={siteBrief.beforeAfter.titleBefore}
              emphasis={siteBrief.beforeAfter.titleEmphasis}
              after={siteBrief.beforeAfter.titleAfter}
            />
          }
          subtitle={siteBrief.beforeAfter.subtitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          ref={ref}
          className="group relative aspect-[16/10] w-full select-none overflow-hidden rounded-3xl shadow-luxe"
          onMouseMove={(e) => dragging.current && move(e.clientX)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchMove={(e) => move(e.touches[0].clientX)}
        >
          <img
            src={landingImages.beforeAfter.after}
            alt={siteBrief.beforeAfter.afterImageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <img
              src={landingImages.beforeAfter.before}
              alt={siteBrief.beforeAfter.beforeImageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                width: `${(100 / Math.max(pos, 0.5)) * 100}%`,
                maxWidth: "none",
              }}
              loading="lazy"
            />
          </div>

          <span className="absolute left-4 top-4 rounded-full glass-dark px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-white">
            {siteBrief.beforeAfter.beforeLabel}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-gradient-emerald px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-white">
            {siteBrief.beforeAfter.afterLabel}
          </span>

          <div
            className="absolute top-0 bottom-0 w-px bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]"
            style={{ left: `${pos}%` }}
          >
            <button
              onMouseDown={() => (dragging.current = true)}
              onTouchStart={() => (dragging.current = true)}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 cursor-ew-resize place-items-center rounded-full bg-white text-charcoal shadow-luxe transition group-hover:scale-110"
              aria-label="Drag to compare"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------- Services ------------------- */
function Services() {
  const services = siteBrief.services.items.map((s) => ({
    Icon: siteIcons[s.icon],
    title: s.title,
    desc: s.desc,
    img: landingImages.services[s.imageKey],
    imgAlt: s.imgAlt,
  }));
  return (
    <section id="services" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={siteBrief.services.eyebrow}
          title={
            <TitleEmphasis
              before={siteBrief.services.titleBefore}
              emphasis={siteBrief.services.titleEmphasis}
              after={siteBrief.services.titleAfter}
            />
          }
          subtitle={siteBrief.services.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl bg-card shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-luxe"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.imgAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl glass shadow-card">
                <s.Icon className="h-5 w-5 text-emerald" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-charcoal">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <a
                  href={siteBrief.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald transition hover:gap-3"
                >
                  Book this service <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------- Pricing ------------------- */
function Pricing() {
  const tiers = siteBrief.pricing.tiers;
  return (
    <section id="pricing" className="bg-secondary/50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={siteBrief.pricing.eyebrow}
          title={
            <TitleEmphasis
              before={siteBrief.pricing.titleBefore}
              emphasis={siteBrief.pricing.titleEmphasis}
              after={siteBrief.pricing.titleAfter}
            />
          }
          subtitle={siteBrief.pricing.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative overflow-hidden rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-1.5 md:p-10 ${
                t.featured
                  ? "bg-gradient-charcoal text-white shadow-luxe"
                  : "bg-card shadow-card"
              }`}
            >
              {t.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-gradient-emerald px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white">
                  {t.popularLabel ?? "Most popular"}
                </span>
              )}
              <p className={`text-xs uppercase tracking-[0.25em] ${t.featured ? "text-emerald-glow" : "text-emerald"}`}>
                {t.name}
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-6xl font-semibold md:text-7xl">{t.price}</span>
                <span className={`text-sm ${t.featured ? "text-white/60" : "text-muted-foreground"}`}>{t.from}</span>
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${t.featured ? "text-white/70" : "text-muted-foreground"}`}>
                {t.desc}
              </p>
              <ul className="mt-7 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className={`grid h-5 w-5 place-items-center rounded-full ${t.featured ? "bg-emerald-glow/20 text-emerald-glow" : "bg-emerald/10 text-emerald"}`}>
                      <BadgeCheck className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={siteBrief.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition hover:scale-[1.02] ${
                  t.featured
                    ? "bg-gradient-emerald text-white shadow-emerald"
                    : "bg-charcoal text-white hover:bg-charcoal-soft"
                }`}
              >
                <MessageCircle className="h-4 w-4" /> {siteBrief.pricing.quoteCtaLabel}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------- Reviews ------------------- */
function Reviews() {
  const reviews = siteBrief.reviews.items;
  return (
    <section id="reviews" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={siteBrief.reviews.eyebrow}
          title={
            <TitleEmphasis
              before={siteBrief.reviews.titleBefore}
              emphasis={siteBrief.reviews.titleEmphasis}
              after={siteBrief.reviews.titleAfter}
            />
          }
          subtitle={siteBrief.reviews.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
              className="group relative rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-emerald/30 hover:shadow-card"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-emerald text-emerald" />
                  ))}
                </div>
                <svg viewBox="0 0 48 48" className="h-5 w-5 opacity-60" aria-hidden>
                  <path fill="#4285F4" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/>
                  <path fill="#34A853" d="M46.6 24.5c0-1.6-.2-3.1-.5-4.6H24v9.1h12.7c-.5 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 7-10.3 7-17.7z"/>
                  <path fill="#FBBC05" d="M10.5 28.6c-.5-1.6-.8-3.3-.8-5.1s.3-3.5.8-5.1l-7.9-6.1C.9 15.6 0 19.7 0 24s.9 8.4 2.6 11.7l7.9-7.1z"/>
                  <path fill="#EA4335" d="M24 48c6.2 0 11.5-2 15.3-5.5l-7.7-6c-2.1 1.4-4.8 2.3-7.6 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
                </svg>
              </div>
              <p className="text-sm leading-relaxed text-foreground/85">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-emerald font-display text-sm font-semibold text-white">
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.area}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------- Why Choose Us ------------------- */
function WhyUs() {
  const items = siteBrief.whyUs.items.map((it) => ({
    Icon: siteIcons[it.icon],
    title: it.title,
    desc: it.desc,
  }));
  return (
    <section className="relative overflow-hidden bg-gradient-charcoal px-6 py-24 text-white md:py-32">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald/30 blur-3xl" />
        <div className="absolute -right-40 bottom-10 h-[28rem] w-[28rem] rounded-full bg-emerald-glow/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-emerald-glow">{siteBrief.whyUs.eyebrow}</p>
          <h2 className="text-balance font-display text-4xl font-medium leading-tight md:text-5xl lg:text-6xl">
            <TitleEmphasis
              before={siteBrief.whyUs.titleBefore}
              emphasis={siteBrief.whyUs.titleEmphasis}
              after={siteBrief.whyUs.titleAfter}
            />
          </h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative bg-charcoal p-8 transition hover:bg-charcoal-soft"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/15 text-emerald-glow transition group-hover:scale-110 group-hover:bg-emerald/25">
                <it.Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------- Final CTA ------------------- */
function FinalCTA() {
  return (
    <section className="px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-charcoal p-10 text-center text-white shadow-luxe md:p-20"
      >
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald/40 blur-3xl" />
        </div>
        <div className="relative">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-emerald-glow">{siteBrief.finalCta.eyebrow}</p>
          <h2 className="text-balance font-display text-4xl font-medium leading-tight md:text-6xl lg:text-7xl">
            {siteBrief.finalCta.titleLine1} <br className="hidden md:block" />
            <span className="italic gradient-text">{siteBrief.finalCta.titleEmphasis}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            {siteBrief.finalCta.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={siteBrief.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-emerald px-8 py-4 text-base font-medium text-white shadow-emerald transition-all hover:scale-[1.04]"
            >
              <MessageCircle className="h-5 w-5" /> {siteBrief.finalCta.whatsappLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={siteBrief.contact.phoneTel}
              className="inline-flex items-center gap-2 rounded-full glass-dark px-8 py-4 text-base font-medium text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {siteBrief.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------- Footer ------------------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal px-6 py-16 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-emerald">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold text-white">{siteBrief.brand.name}</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">{siteBrief.brand.footerTagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{siteBrief.brand.footerBlurb}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-glow">{siteBrief.footer.visitHeading}</p>
          <p className="mt-4 flex items-start gap-3 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow" />
            <span>
              {siteBrief.footer.addressLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </Fragment>
              ))}
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-glow">{siteBrief.footer.touchHeading}</p>
          <a href={siteBrief.contact.phoneTel} className="mt-4 flex items-center gap-3 text-sm text-white/75 hover:text-white">
            <Phone className="h-4 w-4 text-emerald-glow" /> {siteBrief.contact.phoneDisplay}
          </a>
          <a
            href={siteBrief.contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-3 text-sm text-white/75 hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-emerald-glow" /> {siteBrief.footer.whatsappLinkLabel}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} {siteBrief.footer.copyrightName}. All rights reserved.</p>
        <p>{siteBrief.footer.areaStrip}</p>
      </div>
    </footer>
  );
}

/* ------------------- Sticky WhatsApp ------------------- */
function StickyWhatsApp() {
  return (
    <motion.a
      href={siteBrief.contact.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-emerald md:h-16 md:w-16"
      aria-label={siteBrief.stickyWhatsappAria}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-30" />
      <MessageCircle className="relative h-6 w-6 md:h-7 md:w-7" />
    </motion.a>
  );
}

/* ------------------- Page ------------------- */
function Landing() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader done={loaded} />
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <TrustSection />
        <BeforeAfter />
        <Services />
        <Pricing />
        <Reviews />
        <WhyUs />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
