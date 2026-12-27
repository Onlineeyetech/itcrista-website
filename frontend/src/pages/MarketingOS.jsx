import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/marketingos/MarketingOS.css";
import { APP_URL, Reveal } from "../components/marketingos/shared";
import dashboardImage from "../components/marketingos/dashboardImage";

const FEATURES = [
  {
    icon: "◈",
    title: "Live Shopify + Meta data",
    wide: true,
    text: "Orders, revenue, products, ad spend, campaigns, CTR and CPC sync automatically every 15 minutes. If a source is not connected, we say so — never demo numbers.",
    mini: [
      ["Revenue", "₹4,82,540"],
      ["Orders", "1,284"],
      ["Sync", "15 min"],
    ],
  },
  {
    icon: "◎",
    title: "COD / RTO tracking",
    text: "COD vs prepaid split, RTO count, rate and estimated loss on every order.",
  },
  {
    icon: "⬢",
    title: "True profit",
    text: "Product cost, shipping, gateway fees and RTO deducted — net profit per order.",
  },
  {
    icon: "▦",
    title: "Daily report + PDF",
    text: "Professional A4 report every morning with notification and one-click PDF.",
  },
  {
    icon: "⬣",
    title: "Client workspaces",
    text: "Invite clients by email. Each sees only their own dashboard and reports.",
  },
  {
    icon: "✦",
    title: "Alerts that save money",
    wide: true,
    text: "Low-stock warnings before ads burn budget, and anomaly alerts when sales drop sharply versus your 7-day average — with the real numbers attached.",
    mini: [
      ["Stock alert", "Before it ends"],
      ["Sales drop", "40%+ flagged"],
      ["Forecast", "7 / 30 days"],
    ],
  },
];

const STEPS = [
  {
    title: "Create your workspace",
    text: "Register your agency, add a client workspace and invite your team or client by email.",
  },
  {
    title: "Connect store & ads",
    text: "Connect Shopify and Facebook in minutes. Data starts syncing automatically every 15 minutes.",
  },
  {
    title: "Get the daily report",
    text: "Every morning: yesterday's revenue, orders, ROAS and profit — in-app, PDF and WhatsApp-ready.",
  },
];

const PLANS = [
  {
    name: "Starter",
    monthlyPrice: "₹999",
    features: [
      "1 workspace — store, service business or client",
      "Shopify & WooCommerce sync, refreshed every 15 minutes",
      "Meta Ads + Google Analytics & Search Console",
      "Sales, Orders, Returns & true-profit Finance",
      "Profit Leak Detector — leaks priced in ₹",
      "Health score, smart alerts & morning digest",
      "White-label reports with your logo (PDF + email)",
      "Top Creatives, Competitor Tracker & Theme Comparison",
      "Unlimited Swipe File + Brief Builder",
      "Service leads pipeline with CPL tracking",
      "Daily report, AI Advisor & in-app support",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: "₹3,999",
    hot: true,
    features: [
      "5 client workspaces",
      "Shopify & WooCommerce sync, refreshed every 15 minutes",
      "Meta Ads + Google Analytics & Search Console",
      "Sales, Orders, Returns & true-profit Finance",
      "Profit Leak Detector — leaks priced in ₹",
      "Health score, smart alerts & morning digest",
      "White-label reports with your logo (PDF + email)",
      "Top Creatives, Competitor Tracker & Theme Comparison",
      "Unlimited Swipe File + Brief Builder",
      "Service leads pipeline with CPL tracking",
      "Daily report, AI Advisor & in-app support",
    ],
  },
  {
    name: "Agency",
    monthlyPrice: "₹8,999",
    features: [
      "20 client workspaces",
      "Shopify & WooCommerce sync, refreshed every 15 minutes",
      "Meta Ads + Google Analytics & Search Console",
      "Sales, Orders, Returns & true-profit Finance",
      "Profit Leak Detector — leaks priced in ₹",
      "Health score, smart alerts & morning digest",
      "White-label reports with your logo (PDF + email)",
      "Top Creatives, Competitor Tracker & Theme Comparison",
      "Unlimited Swipe File + Brief Builder",
      "Service leads pipeline with CPL tracking",
      "Daily report, AI Advisor & in-app support",
    ],
  },
];

const FAQS = [
  {
    q: "Is the data real or demo?",
    a: "Real. Revenue and orders come directly from your Shopify store, ad spend from Meta. Anything not connected is clearly labelled “Not connected”.",
  },
  {
    q: "Can my client see other clients' data?",
    a: "Never. Every client gets a separate workspace and login, and sees only their own store, ads and reports.",
  },
  {
    q: "How often does data update?",
    a: "Automatically every 15 minutes, plus a Sync Now button whenever you want the latest numbers instantly.",
  },
  {
    q: "Do I need a card for the trial?",
    a: "No. The 14-day trial needs no card, and we will notify you before billing begins.",
  },
];

export default function MarketingOS() {
  return (
    <main className="mos-page" data-testid="marketingos-page">
      <Helmet>
        <title>MarketingOS by ITcrista — Shopify + Meta Ads Dashboard</title>
        <meta
          name="description"
          content="MarketingOS is a marketing analytics dashboard for agencies and store owners. It connects your Shopify store, Meta ads, Google Analytics (GA4) and Google Search Console with read-only access — revenue, ad spend, ROAS, traffic and search performance in one place, with daily reports. Google data is never sold or shared."
        />
        <link rel="canonical" href="https://itcrista.in/marketingos" />
      </Helmet>

      <div className="mos-gridbg" />

      <header className="mos-wrap mos-hero">
        <Reveal>
          <span className="mos-pill">
            <span className="mos-dot" /> MarketingOS · By ITcrista
          </span>
          <h1>
            Know your real profit.
            <br />
            <span className="mos-grad">Every single morning.</span>
          </h1>
          <p>
            Ads, sales and leads — one clear view. MarketingOS connects your
            store, Meta ads and leads into one live dashboard — revenue, ad
            spend, ROAS, COD/RTO, CPL and true profit, refreshed every 15
            minutes. Built for agencies, online stores and service businesses.
          </p>
          <div className="mos-btns">
            <a className="mos-btn" href={APP_URL}>
              Start Free Trial →
            </a>
            <a className="mos-btn2" href="#pricing">
              View Pricing
            </a>
          </div>
          <div className="mos-trial">
            14-day free trial · No card required · Cancel anytime
          </div>
          <div className="mos-chips">
            {["Shopify", "Meta Ads", "Google Analytics", "Search Console", "Daily PDF Report", "Client Workspaces"].map((c) => (
              <span className="mos-chip" key={c}>
                <i>◆</i>
                {c}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <figure className="mos-shot">
            <div className="mos-shot-bar">
              <div className="mos-dots">
                <i style={{ background: "#F87171" }} />
                <i style={{ background: "#FBBF24" }} />
                <i style={{ background: "#34D399" }} />
              </div>
              <div className="mos-shot-url">MarketingOS · Overview</div>
            </div>
            <img
              src={dashboardImage}
              alt="MarketingOS sample dashboard with demo data — revenue, orders, ad spend and ROAS"
              loading="lazy"
              decoding="async"
              width="1400"
              height="875"
            />
            <figcaption className="mos-shot-cap">
              Sample dashboard with demo data. Your numbers sync from your
              own Shopify and Meta accounts.
            </figcaption>
          </figure>
        </Reveal>
      </header>

      <section className="mos-wrap mos-block">
        <Reveal>
          <div className="mos-eyebrow">Everything in one place</div>
          <h2>
            Fourteen modules.
            <br />
            <span className="mos-grad">Zero spreadsheets.</span>
          </h2>
          <p className="mos-lead">
            Stop stitching screenshots from Shopify, Ads Manager and Excel.
            MarketingOS keeps every number live, honest and in one place — for
            your agency and every client.
          </p>
        </Reveal>
        <Reveal className="mos-bento">
          {FEATURES.map((f) => (
            <div className={`mos-card${f.wide ? " mos-card-wide" : ""}`} key={f.title}>
              <div className="mos-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.mini && (
                <div className="mos-mini">
                  {f.mini.map(([label, value]) => (
                    <span key={label}>
                      {label}
                      <b>{value}</b>
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mos-wrap mos-block">
        <Reveal>
          <div className="mos-eyebrow">How it works</div>
          <h2>
            Live in <span className="mos-grad">three steps</span>
          </h2>
        </Reveal>
        <Reveal className="mos-steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.title}>
              {i > 0 && <div className="mos-arrow">→</div>}
              <div className="mos-step">
                <div className="mos-num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </React.Fragment>
          ))}
        </Reveal>
      </section>

      <section className="mos-wrap mos-block" id="pricing">
        <Reveal>
          <div className="mos-eyebrow">Pricing</div>
          <h2>
            Simple plans that
            <br />
            <span className="mos-grad">grow with you</span>
          </h2>
          <p className="mos-lead">
            Plans differ only by workspace count. Start with a 14-day free trial, no card required. Prices are plus GST, billed monthly.
          </p>
          </Reveal>
        <Reveal className="mos-plans">
          {PLANS.map((plan) => (
            <div className={`mos-plan${plan.hot ? " mos-plan-hot" : ""}`} key={plan.name}>
              {plan.hot && <div className="mos-tag">MOST POPULAR</div>}
              <small>{plan.name}</small>
              <div className="mos-price">
                {plan.monthlyPrice}
                <span> /month + GST</span>
              </div>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className="mos-pbtn" href={APP_URL}>
                Start Free Trial
              </a>
            </div>
          ))}
        </Reveal>
        <div className="mos-note">
          Online billing is being rolled out — start your free trial today and
          we will notify you before any charge. When the trial or a plan ends,
          your dashboard pauses behind a plan screen until a plan is
          activated; your data is never deleted, and full access returns
          immediately when a plan is activated.
        </div>
      </section>

      <section className="mos-wrap mos-block" id="google-data">
        <Reveal>
          <div className="mos-eyebrow">Google Analytics &amp; Search Console</div>
          <h2>
            Your Google data,
            <br />
            <span className="mos-grad">read-only and private.</span>
          </h2>
          <p className="mos-lead">
            MarketingOS is a marketing analytics dashboard for agencies and
            online store owners. When you choose to connect Google, we request
            read-only access to Google Analytics (GA4) and Google Search
            Console only — so your traffic and search performance sit beside
            your store revenue and ad spend in one place.
          </p>
        </Reveal>
        <Reveal className="mos-faq">
          <div className="mos-q">
            <b>What we read</b>
            <p>
              You select exactly which GA4 property and which verified Search
              Console site to connect. We display your own sessions, users and
              revenue from Analytics, and clicks, impressions, click-through
              rate, average position and top search queries from Search
              Console — inside your private workspace and the reports you
              generate.
            </p>
          </div>
          <div className="mos-q">
            <b>What we never do</b>
            <p>
              MarketingOS never creates, edits or deletes your Analytics or
              Search Console data or settings. Your Google data is never sold,
              never used for advertising or profiling, and never shared with
              other users. MarketingOS is a reporting tool — it does not
              create images or media of any kind.
            </p>
          </div>
          <div className="mos-q">
            <b>You stay in control</b>
            <p>
              Disconnect Google at any time from Integrations in MarketingOS
              and the stored connection is deleted. You can also remove
              MarketingOS from your Google Account third-party access settings
              whenever you like.
            </p>
          </div>
        </Reveal>
        <div className="mos-legal-links" style={{ justifyContent: "center" }}>
          <Link className="mos-chip" to="/marketingos/privacy">Privacy Policy</Link>
          <Link className="mos-chip" to="/marketingos/terms">Terms of Service</Link>
          <Link className="mos-chip" to="/marketingos/data-deletion">Data Deletion</Link>
        </div>
      </section>

      <section className="mos-wrap mos-block">
        <Reveal>
          <div className="mos-eyebrow">Questions</div>
          <h2>Frequently asked</h2>
        </Reveal>
        <Reveal className="mos-faq">
          {FAQS.map((f) => (
            <div className="mos-q" key={f.q}>
              <b>{f.q}</b>
              <p>{f.a}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mos-final">
          <h2>
            Your first daily report
            <br />
            <span className="mos-grad">arrives tomorrow morning.</span>
          </h2>
          <p className="mos-lead">
            Connect your store today and wake up to real numbers.
          </p>
          <div className="mos-btns">
            <a className="mos-btn" href={APP_URL}>
              Start Free Trial →
            </a>
          </div>
          <div className="mos-legal-links" style={{ justifyContent: "center" }}>
            <Link className="mos-chip" to="/marketingos/privacy">Privacy Policy</Link>
            <Link className="mos-chip" to="/marketingos/terms">Terms</Link>
            <Link className="mos-chip" to="/marketingos/data-deletion">Data Deletion</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
