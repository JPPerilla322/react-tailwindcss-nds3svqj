import React, { useEffect, useState } from 'react';

// =============================================
// EvoLegacy – Editable Landing Page
// Tech: React + TailwindCSS (no external deps)
// How to edit:
// 1) Tweak BRAND + PACKAGES objects below (colors, copy, prices, bullets, CTAs)
// 2) Replace placeholders (logos, hero image) with your assets
// 3) Sections can be hidden by toggling `enabled` flags
// =============================================

const BRAND = {
  name: 'EvoLegacy',
  tagline: 'Structure. Discipline. Freedom.',
  primary: '#c50706', // deep red
  bgDark: '#0a0a0a',
  textLight: '#ffffff',
  accent: '#ff2a2a',
  hero: {
    headline: 'Build Discipline into a System.',
    sub: 'Starter, Advanced and Legacy Packs to transform your routine, your skills and your results.',
    ctaPrimary: 'Start with the Starter Pack',
    ctaSecondary: 'Explore all products',
  },
};

const PACKAGES = [
  {
    key: 'starter',
    title: 'Starter Pack',
    price: 67,
    period: 'one-time',
    highlight: 'Structure your next 90 days',
    bullets: [
      '90-Day Challenge (full guide)',
      'Habit Tracker (Avid Tracker)',
      'Financial Clarity System (expense & cash-flow)',
    ],
    cta: 'Get Starter Pack',
    note: 'Perfect if you want structure, habits and money clarity in 90 days.',
    featured: false,
  },
  {
    key: 'advanced',
    title: 'Advanced Pack',
    price: 167,
    period: 'one-time',
    highlight: 'Marketing mastery toolkit',
    bullets: [
      'Marketing Mastery Program (2-in-1 guide)',
      'Marketing Career Guide',
      'Marketing in Action (execution playbooks)',
      'Creator Content Pack (1000+ resources)',
      'Everything in Starter',
    ],
    cta: 'Level Up with Advanced',
    note: 'From portfolio to performance: skills, playbooks and proven assets.',
    featured: true,
  },
  {
    key: 'legacy',
    title: 'Legacy Pack',
    price: 447,
    period: 'one-time',
    highlight: 'Deep Funnels + Pro review',
    bullets: [
      'Deep Funnels Guide (awareness → conversion systems)',
      '1:1 Project Review — Writing Feedback',
      'Everything in Advanced',
    ],
    cta: 'Go Legacy',
    note: 'For builders who want a high-leverage system and expert feedback.',
    featured: false,
  },
];

const INDIVIDUAL = [
  { name: '90-Day Challenge', price: 37 },
  { name: 'Habit Tracker', price: 27 },
  { name: 'Financial Clarity System', price: 27 },
  { name: 'Marketing Mastery Program', price: 147 },
  { name: 'Creator Pack', price: 127 },
  { name: 'Deep Funnels Guide', price: 247 },
  { name: '1:1 Project Feedback', price: 347 },
];

// sección simple (ponla debajo del <Packages />)
function IndividualProducts() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0a0a0a]">
      <Container>
        <SectionTitle
          eyebrow="Buy individually"
          title="Prefer one product?"
          sub="Choose any system or assets one by one."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDIVIDUAL.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-5 flex items-center justify-between"
            >
              <span className="text-neutral-200 text-sm">{p.name}</span>
              <span className="text-white font-medium">${p.price}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const FAQ = [
  {
    q: 'Is this a subscription?',
    a: 'No. All packs are a one‑time payment. You get lifetime access to the files and updates to the current version.',
  },
  {
    q: 'What tools do I need?',
    a: 'Everything runs with common tools: Google Sheets/Excel, Notion (optional), and your preferred editor for content.',
  },
  {
    q: 'What’s the difference between packs?',
    a: 'Starter = habits and finance system. Advanced = marketing skills + 1000+ creative resources. Legacy = deep funnels, retargeting, loyalty and a 1:1 written audit.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'If you haven’t downloaded the assets or accessed the docs, contact us within 7 days. We stand by the quality of the systems.',
  },
];

const SECTIONS = {
  trustBar: { enabled: true },
  valueGrid: { enabled: true },
  packages: { enabled: true },
  testimonial: { enabled: true },
  faq: { enabled: true },
  ctaFinal: { enabled: true },
};

// Utility components
const Container = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ eyebrow, title, sub }) => (
  <div className="text-center max-w-3xl mx-auto">
    {eyebrow && (
      <p className="tracking-widest uppercase text-xs text-neutral-400 mb-2">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl sm:text-4xl font-semibold text-white">{title}</h2>
    {sub && <p className="mt-3 text-neutral-300 leading-relaxed">{sub}</p>}
  </div>
);

const Check = () => (
  <svg
    className="w-5 h-5 flex-none mt-0.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 backdrop-blur bg-black/40">
      <Container className="flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          {/* Logo placeholder */}
          <div className="h-7 w-7 rounded-full bg-red-600" />
          <span className="text-white font-medium tracking-wide">
            {BRAND.name}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-sm">
          <a href="#packages" className="text-neutral-300 hover:text-white">
            Packages
          </a>
          <a href="#faq" className="text-neutral-300 hover:text-white">
            FAQ
          </a>
          <a href="#cta" className="text-neutral-300 hover:text-white">
            Get Started
          </a>
          <a
            href="#"
            className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500 text-white font-medium"
          >
            Buy Now
          </a>
        </div>
      </Container>
    </nav>
  );
}

function Hero() {
  return (
    <header
      className="relative overflow-hidden"
      style={{
        background: `radial-gradient(1200px 600px at 70% -10%, ${BRAND.primary}22, transparent 60%), linear-gradient(180deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      {/* Smoke / gradient overlays */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 10%, rgba(197,7,6,0.35), transparent 35%), radial-gradient(circle at 80% 30%, rgba(197,7,6,0.2), transparent 40%)',
        }}
      />
      <Container className="pt-28 sm:pt-36 pb-20 relative">
        <div className="max-w-2xl">
          <p className="text-xs tracking-widest uppercase text-neutral-400">
            {BRAND.tagline}
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-semibold text-white leading-tight">
            {BRAND.hero.headline}
          </h1>
          <p className="mt-4 text-neutral-300 leading-relaxed">
            {BRAND.hero.sub}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#packages"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-red-600 hover:bg-red-500 text-white font-medium"
            >
              {BRAND.hero.ctaPrimary}
            </a>
            <a
              href="#value"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/10 hover:border-white/20 text-white/90"
            >
              {BRAND.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}

function TrustBar() {
  if (!SECTIONS.trustBar.enabled) return null;
  return (
    <div className="border-y border-white/5 bg-black">
      <Container className="py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          'Clarity‑first systems',
          'Action‑ready templates',
          'Conversion‑driven',
          'One‑time purchase',
        ].map((t) => (
          <div key={t} className="text-neutral-300 text-sm">
            {t}
          </div>
        ))}
      </Container>
    </div>
  );
}

function ValueGrid() {
  if (!SECTIONS.valueGrid.enabled) return null;
  return (
    <section
      id="value"
      className="py-20 bg-gradient-to-b from-black to-[#0a0a0a]"
    >
      <Container>
        <SectionTitle
          eyebrow="Why EvoLegacy"
          title="Stop relying on motivation. Install systems that do the heavy lifting."
          sub="From habits and money clarity to real marketing execution—each pack is a practical toolkit to move you from intention to results."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              h: 'Structure beats chaos',
              p: 'Our 90‑Day protocol replaces willpower with a repeatable routine that compounds results.',
            },
            {
              h: 'Career & business ready',
              p: 'Master marketing fundamentals, get hired, or run campaigns with step‑by‑step playbooks.',
            },
            {
              h: 'Create faster',
              p: '1,000+ resources to make content at speed without sacrificing quality (hooks, overlays, SFX, templates).',
            },
            {
              h: 'Convert traffic',
              p: 'Deep Funnels + retargeting + loyalty—practical flows to turn attention into customers.',
            },
            {
              h: 'Measure & optimize',
              p: 'Simple dashboards and checklists to diagnose where to fix: traffic, offer or landing.',
            },
            {
              h: 'One‑time, lifetime',
              p: 'Pay once. Own the files. Update your systems as you grow—no subscriptions.',
            },
          ].map((card) => (
            <div
              key={card.h}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition"
            >
              <h3 className="text-white font-medium mb-2">{card.h}</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">
                {card.p}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Packages() {
  if (!SECTIONS.packages.enabled) return null;
  return (
    <section id="packages" className="py-24 bg-black">
      <Container>
        <SectionTitle
          eyebrow="Choose your path"
          title="Three packs. One outcome: evolution."
          sub="Pick the level that fits your current stage. You can always upgrade later."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <div
              key={p.key}
              className={`relative rounded-2xl border ${
                p.featured
                  ? 'border-red-600 bg-red-600/10'
                  : 'border-white/10 bg-white/[0.02]'
              } p-6 flex flex-col`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-6 text-[11px] tracking-widest uppercase bg-red-600 text-white px-2 py-1 rounded">
                  Most Popular
                </div>
              )}
              <h3 className="text-white text-xl font-semibold">{p.title}</h3>
              <p className="text-neutral-400 text-sm mt-1">{p.highlight}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-3xl font-semibold text-white">
                  ${p.price}
                </span>
                <span className="text-neutral-400 text-sm">/{p.period}</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-neutral-200">
                    <span className="text-red-500">
                      <Check />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-neutral-400 text-xs leading-relaxed">
                {p.note}
              </p>

              <a
                href="#cta"
                className={`mt-6 inline-flex items-center justify-center px-4 py-3 rounded-md font-medium ${
                  p.featured
                    ? 'bg-red-600 hover:bg-red-500 text-white'
                    : 'border border-white/15 hover:border-white/30 text-white'
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Value anchor under cards */}
        <p className="text-center text-neutral-400 text-sm mt-8">
          Prefer to buy individually? Packs are priced to be more valuable than
          purchasing guides separately.
        </p>
      </Container>
    </section>
  );
}

function Testimonial() {
  if (!SECTIONS.testimonial.enabled) return null;
  return (
    <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black">
      <Container>
        <SectionTitle
          eyebrow="Proof in the process"
          title="Built from years of execution: content, CRO and growth."
          sub="Crafted by a conversion specialist and content director—battle‑tested principles packaged into simple systems."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <figure
              key={i}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <blockquote className="text-neutral-200 text-sm leading-relaxed">
                “The frameworks helped me replace motivation with systems. I
                finally know *what* to do each day.”
              </blockquote>
              <figcaption className="mt-4 text-neutral-400 text-xs">
                Customer — Creator & Founder
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FAQSection() {
  if (!SECTIONS.faq.enabled) return null;
  return (
    <section id="faq" className="py-24 bg-black">
      <Container>
        <SectionTitle
          eyebrow="Questions"
          title="Frequently asked questions"
          sub="If you need help choosing the right pack, reach out via DM—happy to guide you."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-white/10 bg-white/[0.02] p-5"
            >
              <summary className="cursor-pointer list-none flex items-start justify-between gap-3">
                <span className="text-white font-medium">{item.q}</span>
                <span className="text-neutral-400 group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-3 text-neutral-300 text-sm leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FinalCTA() {
  if (!SECTIONS.ctaFinal.enabled) return null;
  return (
    <section
      id="cta"
      className="relative overflow-hidden py-24"
      style={{
        background: `radial-gradient(1000px 500px at 10% -10%, ${BRAND.primary}22, transparent 60%), linear-gradient(180deg, #000, #0a0a0a)`,
      }}
    >
      <Container className="relative">
        <div className="max-w-3xl text-center mx-auto">
          <h3 className="text-white text-2xl sm:text-4xl font-semibold">
            Ready to start your evolution?
          </h3>
          <p className="mt-3 text-neutral-300">
            Pick your pack and get instant access. Install systems that
            compound—habits, money clarity, real marketing and deep funnels.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#packages"
              className="px-5 py-3 rounded-md bg-red-600 hover:bg-red-500 text-white font-medium"
            >
              See pricing
            </a>
            <a
              href="#"
              className="px-5 py-3 rounded-md border border-white/15 text-white hover:border-white/30"
            >
              Download free resources
            </a>
          </div>
        </div>

        {/* Email capture (no backend) */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 max-w-xl mx-auto flex gap-2"
        >
          <input
            type="email"
            required
            placeholder="Enter your email for launch updates"
            className="flex-1 rounded-md bg-black/60 border border-white/10 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          <button className="px-5 py-3 rounded-md bg-white text-black font-medium hover:bg-neutral-100">
            Notify me
          </button>
        </form>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <Container className="py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400 text-sm">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 rounded-full bg-red-600" />
          <span>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-white">
            Terms
          </a>
          <a href="#" className="hover:text-white">
            Privacy
          </a>
          <a href="#" className="hover:text-white">
            Contact
          </a>
        </div>
      </Container>
    </footer>
  );
}

export default function EvoLegacyLanding() {
  // Basic SEO (client‑side) – title + meta color
  useEffect(() => {
    document.title = `${BRAND.name} – Starter, Advanced & Legacy Packs`;
    const metaTheme =
      document.querySelector('meta[name="theme-color"]') ||
      document.createElement('meta');
    metaTheme.setAttribute('name', 'theme-color');
    metaTheme.setAttribute('content', BRAND.bgDark);
    document.head.appendChild(metaTheme);
  }, []);

  // Simple color utility for inline styles
  const rootStyle = {
    backgroundColor: BRAND.bgDark,
    color: BRAND.textLight,
  };

  return (
    <div style={rootStyle} className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <ValueGrid />
      <Packages />
      <IndividualProducts />
      <Testimonial />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
