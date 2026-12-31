import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/marketingos/MarketingOS.css";
import { APP_URL, Reveal } from "../components/marketingos/shared";
import slideImages from "../components/marketingos/slideImages";
import {
  ShopifyIcon, MetaIcon, GAIcon, GSCIcon, WooIcon, WhatsAppIcon,
} from "../components/marketingos/brandIcons";

const SLIDES = [
  { name: "Command Center", headline: <>Every client. One screen. <span className="mos-grad">Zero guessing.</span></>,
    line: "Command Center shows each client's revenue, ROAS, profit leaks and urgent alerts together — so your morning starts with exactly who needs attention.",
    alt: "Real MarketingOS Command Center screen with labelled demo data" },
  { name: "Top Creatives", headline: <>See which ads earn. <span className="mos-grad">Cut which ads burn.</span></>,
    line: "Top Creatives ranks every photo and video ad by spend, ROAS and purchases, compares the previous period, and flags winners, losers and tired creatives.",
    alt: "Real MarketingOS Top Creatives screen with labelled demo data" },
  { name: "Swipe File", headline: <>Save winning ads. <span className="mos-grad">Brief in one click.</span></>,
    line: "Swipe File stores competitor ads you save yourself, tags why they work, and turns any of them into a ready brief your designer can shoot from.",
    alt: "Real MarketingOS Swipe File screen with labelled demo data" },
  { name: "Profit Leak Detector", headline: <>Find the leaks. <span className="mos-grad">Priced in rupees.</span></>,
    line: "Profit Leak Detector prices RTO, unconfirmed COD, refunds, discounts and stock-outs in rupees — with one clear fix for every leak it finds.",
    alt: "Real MarketingOS Profit Leak Detector screen with labelled demo data" },
  { name: "White-label Report", headline: <>Client reports with <span className="mos-grad">your logo, not ours.</span></>,
    line: "Set your agency name, logo and brand colour once — every client report PDF and email carries your brand, ready to send in one click.",
    alt: "Real MarketingOS white-label branding screen with Demo Store preview" },
];

function HeroSlider() {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const touchX = React.useRef(null);
  React.useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 3600);
    return () => window.clearInterval(t);
  }, [paused, index]);
  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);
  const slide = SLIDES[index];
  return (
    <div className="mos2-hero"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="mos2-hero-copy" key={slide.name}>
        <span className="mos-pill"><span className="mos-dot" /> MarketingOS · {slide.name}</span>
        <h1>{slide.headline}</h1>
        <p>{slide.line}</p>
        <div className="mos-btns">
          <a className="mos-btn" href={APP_URL}>Start 14-Day Free Trial →</a>
          <a className="mos-btn2" href="#pricing">View Pricing</a>
        </div>
        <div className="mos2-ticks">
          <span><b>✓</b> No card required</span>
          <span><b>✓</b> Cancel anytime</span>
          <span><b>✓</b> Setup in 10 minutes</span>
        </div>
        <div className="mos2-stats">
          <div><strong>5<span className="mos-grad">-in-1</span></strong><small>TOOLS REPLACED</small></div>
          <div><strong>15<span className="mos-grad">min</span></strong><small>AUTO SYNC</small></div>
          <div><strong>20</strong><small>CLIENT WORKSPACES</small></div>
          <div><strong>14<span className="mos-grad">days</span></strong><small>FREE TRIAL</small></div>
        </div>
      </div>
      <figure className="mos2-shotwrap">
        <div className="mos2-shot">
          <div className="mos-shot-bar">
            <div className="mos-dots">
              <i style={{ background: "#F87171" }} /><i style={{ background: "#FBBF24" }} /><i style={{ background: "#34D399" }} />
            </div>
            <div className="mos-shot-url">marketingos.itcrista.in</div>
            <span className="mos2-shot-tag">{slide.name.toUpperCase()}</span>
          </div>
          <div className="mos-slider" role="region" aria-roledescription="carousel" aria-label="MarketingOS top agency features"
            onTouchStart={(e) => { setPaused(true); touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
              touchX.current = null;
              window.setTimeout(() => setPaused(false), 4000);
            }}>
            <div className="mos-slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {SLIDES.map((s, i) => (
                <img key={s.name} src={slideImages[i]} alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"} decoding="async"
                  width="1200" height="675" draggable="false" />
              ))}
            </div>
            <button type="button" className="mos-slider-btn mos-slider-prev" aria-label="Previous feature" onClick={() => go(index - 1)}>‹</button>
            <button type="button" className="mos-slider-btn mos-slider-next" aria-label="Next feature" onClick={() => go(index + 1)}>›</button>
          </div>
        </div>
        <div className="mos2-dots" role="tablist" aria-label="Features">
          {SLIDES.map((s, i) => (
            <button key={s.name} type="button" role="tab" aria-selected={i === index}
              className={i === index ? "mos-slider-dot is-active" : "mos-slider-dot"}
              aria-label={`Show ${s.name}`} onClick={() => go(i)} />
          ))}
        </div>
        <figcaption className="mos2-shot-note">
          Real dashboard screens with labelled demo data.
        </figcaption>
      </figure>
    </div>
  );
}

const BRANDS = [
  { name: "Shopify", Icon: ShopifyIcon, bg: "rgba(149,191,71,.14)" },
  { name: "Meta Ads", Icon: MetaIcon, bg: "rgba(0,129,251,.14)" },
  { name: "Google Analytics", Icon: GAIcon, bg: "rgba(232,113,10,.14)" },
  { name: "Search Console", Icon: GSCIcon, bg: "rgba(66,133,244,.14)" },
  { name: "WooCommerce", Icon: WooIcon, bg: "rgba(255,255,255,.92)", wide: true },
  { name: "WhatsApp", Icon: WhatsAppIcon, bg: "rgba(37,211,102,.13)" },
];

const ic = (p) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
);
const FEATURES = [
  { icon: ic(<><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>),
    title: "Agency Command Center", text: "All clients on one screen — revenue, ROAS, alerts and who needs attention today." },
  { icon: ic(<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />),
    title: "Top Creatives", text: "Winner, loser and fatigue verdicts on every Meta ad creative, automatically." },
  { icon: ic(<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />),
    title: "Swipe File + Brief Builder", text: "Save winning ads in one click, turn them into designer-ready briefs." },
  { icon: ic(<><path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z" /><path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" /></>),
    title: "Profit Leak Detector", text: "COD, RTO, refunds and discount leaks — priced in rupees, not percentages." },
  { icon: ic(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>),
    title: "White-Label Reports", text: "One-click client PDF in your agency branding. Daily report on WhatsApp and email." },
  { icon: ic(<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
    title: "Leads & Service Mode", text: "Real estate, clinics, coaches — leads, CPL, visits and won deals, no order clutter." },
];

const STEPS = [
  { n: "01", title: "Create your workspace", text: "Sign up as agency, store owner or service business. Your clients each get their own private room." },
  { n: "02", title: "Connect store & ads", text: "Shopify or WooCommerce, Meta Ads and Google — read-only, secure, about ten minutes." },
  { n: "03", title: "Wake up to clarity", text: "Auto-sync every 15 minutes, morning report ready, alerts only when money needs you." },
];

const PLAN_FEATURES = [
  "Command Center & Top Creatives",
  "Swipe File + Brief Builder",
  "Profit Leak Detector",
  "White-label PDF reports",
  "Daily WhatsApp + email report",
];
const PLANS = [
  { name: "Starter", price: "₹999", ws: "1 workspace" },
  { name: "Growth", price: "₹3,999", ws: "5 workspaces", hot: true },
  { name: "Agency", price: "₹8,999", ws: "20 workspaces" },
];

const FAQS = [
  { q: "Do I need a card for the trial?", a: "No. Fourteen days, every feature, no card. Add payment only when you decide to continue." },
  { q: "Can my client see other clients?", a: "Never. Each client gets a private workspace and sees only their own store, ads and reports." },
  { q: "Is my ad account safe?", a: "Yes. Meta and Google connect read-only. MarketingOS cannot spend, edit or pause your ads." },
  { q: "What happens when the trial ends?", a: "The dashboard pauses behind the plan screen. Your data stays safe and returns in full when a plan starts." },
  { q: "Is the data real or demo?", a: "Real. Revenue and orders come directly from your Shopify store, ad spend from Meta. Anything not connected is clearly labelled “Not connected”." },
  { q: "How often does data update?", a: "Automatically every 15 minutes, plus a Sync Now button whenever you want the latest numbers instantly." },
];

/* Client reviews come live from the MarketingOS dashboard backend — the
   same public endpoint the login page uses. Only real, visible (not
   hidden) verified reviews are returned; when the owner switch is OFF or
   there are no reviews yet, this section renders nothing at all. */
const REVIEWS_URL =
  "https://marketingos-production-5f6ec361.up.railway.app/public/reviews";
const ACCOUNT_LABELS = {
  agency: "Agency",
  store: "Store owner",
  service: "Service business",
};

function Stars({ rating }) {
  return (
    <span className="mos2-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"
          fill={n <= Math.round(rating) ? "#FBBF24" : "none"}
          stroke={n <= Math.round(rating) ? "#FBBF24" : "rgba(255,255,255,.35)"}
          strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3-1.1-6.4L.4 9.4l6.5-.9z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r }) {
  return (
    <article className="mos2-review">
      <Stars rating={r.rating} />
      {r.title ? <h3>{r.title}</h3> : null}
      <p>{r.body}</p>
      {r.ownerReply ? (
        <div className="mos2-review-reply">
          <b>Reply from MarketingOS</b>
          <p>{r.ownerReply}</p>
        </div>
      ) : null}
      <footer>
        <span className="mos2-review-avatar" aria-hidden="true">
          {(r.authorName || "?").trim().charAt(0).toUpperCase()}
        </span>
        <span className="mos2-review-who">
          <b>{r.authorName}</b>
          <small>
            {[r.businessName, ACCOUNT_LABELS[r.accountType] || null]
              .filter(Boolean).join(" \u00b7 ")}
          </small>
        </span>
        <span className="mos2-verified">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          Verified client
        </span>
      </footer>
    </article>
  );
}

function ClientReviews() {
  const [data, setData] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const ctrl = new AbortController();
    fetch(REVIEWS_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.enabled && d.count > 0 && Array.isArray(d.reviews) && d.reviews.length) {
          setData(d);
        }
      })
      .catch(() => { /* reviews are optional — stay hidden on any failure */ });
    return () => ctrl.abort();
  }, []);
  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  if (!data) return null;
  /* Page stays short however many reviews arrive: only the first three
     show inline, the rest open in a window that scrolls inside itself. */
  const shown = data.reviews.slice(0, 3);
  return (
    <section className="mos-wrap mos2-block" id="reviews">
      <Reveal>
        <span className="mos-pill"><span className="mos-dot" /> Client reviews</span>
        <h2 className="mos2-h2">Rated <span className="mos-grad">{Number(data.average).toFixed(1)} / 5</span> by
          {" "}{data.count} verified {data.count === 1 ? "client" : "clients"}.</h2>
        <p className="mos2-lead mos2-lead-left">
          Every review below comes from a real MarketingOS account — no paid or
          invented ratings.
        </p>
      </Reveal>
      <Reveal className="mos2-reviews">
        {shown.map((r) => <ReviewCard key={r.id} r={r} />)}
      </Reveal>
      {data.reviews.length > 3 ? (
        <div className="mos2-reviews-more">
          <button type="button" className="mos-btn2" onClick={() => setOpen(true)}>
            Read all {data.count} reviews
          </button>
        </div>
      ) : null}
      {open ? (
        <div className="mos2-reviews-overlay" role="dialog" aria-modal="true"
          aria-label="All client reviews" onClick={() => setOpen(false)}>
          <div className="mos2-reviews-window" onClick={(e) => e.stopPropagation()}>
            <div className="mos2-reviews-window-head">
              <b>{Number(data.average).toFixed(1)} / 5 · {data.count} verified reviews</b>
              <button type="button" aria-label="Close reviews" onClick={() => setOpen(false)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mos2-reviews-scroll">
              {data.reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function Faq() {
  const [open, setOpen] = React.useState(0);
  return (
    <div className="mos2-faq">
      {FAQS.map((f, i) => (
        <div className="mos2-q" key={f.q}>
          <button type="button" aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}>
            <b>{f.q}</b>
            <span className="mos2-q-sign">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

export default function MarketingOS() {
  return (
    <main className="mos-page" data-testid="marketingos-page">
      <Helmet>
        <title>MarketingOS by ITcrista — Shopify + Meta Ads Dashboard</title>
        <meta name="description"
          content="MarketingOS is a marketing analytics dashboard for agencies and store owners. It connects your Shopify store, Meta ads, Google Analytics (GA4) and Google Search Console with read-only access — revenue, ad spend, ROAS, traffic and search performance in one place, with daily reports. Google data is never sold or shared." />
        <link rel="canonical" href="https://itcrista.in/marketingos" />
      </Helmet>
      <div className="mos-gridbg" />
      <div className="mos2-glow mos2-glow-a" />
      <div className="mos2-glow mos2-glow-b" />

      <header className="mos-wrap mos2-hero-wrap">
        <Reveal><HeroSlider /></Reveal>
      </header>

      <section className="mos2-connects">
        <div className="mos-wrap mos2-connects-row">
          <span className="mos2-connects-label">CONNECTS<br />WITH</span>
          {BRANDS.map(({ name, Icon, bg, wide }) => (
            <span className="mos2-brand" key={name}>
              <span className={`mos2-brandicon${wide ? " mos2-brandicon-wide" : ""}`} style={{ background: bg }}>
                <Icon />
              </span>
              {name}
            </span>
          ))}
        </div>
      </section>

      <section className="mos-wrap mos2-block">
        <Reveal>
          <span className="mos-pill"><span className="mos-dot" /> Why agencies switch</span>
          <div className="mos2-head-row">
            <h2>Everything your agency<br />checks daily. <span className="mos-grad">One screen.</span></h2>
            <p>No more five tabs, five logins and end-of-month spreadsheet panic. MarketingOS brings it together, live.</p>
          </div>
        </Reveal>
        <Reveal className="mos2-feats">
          {FEATURES.map((f) => (
            <div className="mos2-card" key={f.title}>
              <div className="mos2-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <a className="mos2-explore" href={APP_URL}>Explore feature →</a>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mos-wrap mos2-block">
        <Reveal>
          <span className="mos-pill"><span className="mos-dot" /> Inside the dashboard</span>
          <h2 className="mos2-h2">See the work, <span className="mos-grad">not just the numbers.</span></h2>
        </Reveal>
        <Reveal className="mos2-showcase">
          <div className="mos2-show-big">
            <img src={slideImages[1]} alt="Real MarketingOS Top Creatives screen with labelled demo data"
              loading="lazy" decoding="async" width="1200" height="675" />
            <div className="mos2-show-body">
              <b>Top Creatives</b>
              <p>Which ad is winning, which is tired, which is burning money — verdict on every creative, with spend vs ROAS.</p>
              <div className="mos2-verdicts">
                <span style={{ borderColor: "rgba(52,211,153,.4)", color: "#34D399" }}>Winner</span>
                <span style={{ borderColor: "rgba(248,113,113,.4)", color: "#F87171" }}>Loser</span>
                <span style={{ borderColor: "rgba(251,191,36,.4)", color: "#FBBF24" }}>Fatigue</span>
                <span style={{ borderColor: "rgba(6,182,212,.4)", color: "#06B6D4" }}>Previous-period compare</span>
              </div>
            </div>
          </div>
          <div className="mos2-show-side">
            <div className="mos2-show-small">
              <img src={slideImages[2]} alt="Real MarketingOS Swipe File screen with labelled demo data"
                loading="lazy" decoding="async" width="1200" height="675" />
              <div className="mos2-show-body-sm">
                <b>Swipe File</b>
                <p>Save winning ads from Ad Library in one click. Brief your designer in minutes.</p>
              </div>
            </div>
            <div className="mos2-show-small">
              <img src={slideImages[3]} alt="Real MarketingOS Profit Leak Detector screen with labelled demo data"
                loading="lazy" decoding="async" width="1200" height="675" />
              <div className="mos2-show-body-sm">
                <b>Profit Leak Detector</b>
                <p>COD, RTO, refunds and discount leaks — found and priced in rupees.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mos2-how">
        <div className="mos-wrap">
          <Reveal>
            <span className="mos-pill"><span className="mos-dot" /> How it works</span>
            <h2 className="mos2-h2">Live in <span className="mos-grad">three steps.</span></h2>
          </Reveal>
          <Reveal className="mos2-steps">
            {STEPS.map((s) => (
              <div className="mos2-step" key={s.n}>
                <div className="mos2-step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <ClientReviews />

      <section className="mos-wrap mos2-block mos2-pricing" id="pricing">
        <Reveal>
          <span className="mos-pill"><span className="mos-dot" /> Pricing</span>
          <h2 className="mos2-h2">One price. <span className="mos-grad">Every feature.</span></h2>
          <p className="mos2-lead">
            Plans differ only by how many client workspaces you run. 14-day free trial, no card. Prices plus GST, billed monthly.
          </p>
        </Reveal>
        <Reveal className="mos2-plans">
          {PLANS.map((plan) => (
            <div className={`mos2-plan${plan.hot ? " mos2-plan-hot" : ""}`} key={plan.name}>
              {plan.hot
                ? <span className="mos2-pop">MOST POPULAR</span>
                : <span className="mos2-ws">{plan.ws.toUpperCase()}</span>}
              <div className="mos2-plan-name">{plan.name}</div>
              <div className="mos2-price">{plan.price}<span> /month + GST</span></div>
              <p className="mos2-plan-ws">{plan.ws} · every feature included</p>
              <ul>
                {PLAN_FEATURES.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a className={plan.hot ? "mos-btn mos2-plan-btn" : "mos-btn2 mos2-plan-btn"} href={APP_URL}>
                Start Free Trial
              </a>
            </div>
          ))}
        </Reveal>
        <p className="mos2-lock-note">
          Trial or plan ends? Dashboard pauses behind the plan screen — your data is never
          deleted, and full access returns the moment a plan starts. Online billing is being
          rolled out — start your free trial today and we will notify you before any charge.
        </p>
      </section>

      <section className="mos-wrap mos2-block" id="google-data">
        <Reveal>
          <span className="mos-pill"><span className="mos-dot" /> Google Analytics &amp; Search Console</span>
          <h2 className="mos2-h2">Your Google data,<br /><span className="mos-grad">read-only and private.</span></h2>
          <p className="mos2-lead mos2-lead-left">
            MarketingOS is a marketing analytics dashboard for agencies and online store
            owners. When you choose to connect Google, we request read-only access to
            Google Analytics (GA4) and Google Search Console only — so your traffic and
            search performance sit beside your store revenue and ad spend in one place.
          </p>
        </Reveal>
        <Reveal className="mos2-google">
          <div className="mos2-q"><b>What we read</b>
            <p>You select exactly which GA4 property and which verified Search Console site
            to connect. We display your own sessions, users and revenue from Analytics, and
            clicks, impressions, click-through rate, average position and top search queries
            from Search Console — inside your private workspace and the reports you generate.</p></div>
          <div className="mos2-q"><b>What we never do</b>
            <p>MarketingOS never creates, edits or deletes your Analytics or Search Console
            data or settings. Your Google data is never sold, never used for advertising or
            profiling, and never shared with other users. MarketingOS is a reporting tool —
            it does not create images or media of any kind.</p></div>
          <div className="mos2-q"><b>You stay in control</b>
            <p>Disconnect Google at any time from Integrations in MarketingOS and the stored
            connection is deleted. You can also remove MarketingOS from your Google Account
            third-party access settings whenever you like.</p></div>
        </Reveal>
        <div className="mos-legal-links">
          <Link className="mos-chip" to="/marketingos/privacy">Privacy Policy</Link>
          <Link className="mos-chip" to="/marketingos/terms">Terms of Service</Link>
          <Link className="mos-chip" to="/marketingos/data-deletion">Data Deletion</Link>
        </div>
      </section>

      <section className="mos-wrap mos2-block">
        <div className="mos2-faq-row">
          <Reveal>
            <span className="mos-pill"><span className="mos-dot" /> FAQ</span>
            <h2 className="mos2-h2">Questions,<br /><span className="mos-grad">answered straight.</span></h2>
            <p className="mos2-lead mos2-lead-left">
              Still unsure? Talk to us — a human from ITCrista replies, not a bot queue.
            </p>
            <div className="mos-btns">
              <Link className="mos-btn2" to="/contact">Talk to ITCrista →</Link>
            </div>
          </Reveal>
          <Reveal><Faq /></Reveal>
        </div>

        <Reveal className="mos2-final">
          <div className="mos-gridbg" />
          <div className="mos2-final-in">
            <h2>Your next client report<br />could take <span className="mos-grad">one click.</span></h2>
            <p>Start the free trial today. Connect your first store and ad account in minutes.</p>
            <div className="mos-btns">
              <a className="mos-btn" href={APP_URL}>Start 14-Day Free Trial →</a>
              <Link className="mos-btn2" to="/contact">Book a Demo</Link>
            </div>
            <div className="mos-legal-links" style={{ justifyContent: "center" }}>
              <Link className="mos-chip" to="/marketingos/privacy">Privacy Policy</Link>
              <Link className="mos-chip" to="/marketingos/terms">Terms</Link>
              <Link className="mos-chip" to="/marketingos/data-deletion">Data Deletion</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
