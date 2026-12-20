import { Link } from "react-router-dom";
import "../marketingos/MarketingOS.css";
import { APP_URL, Counter, DashboardPreview, Reveal } from "../marketingos/shared";

const CHECKS = [
  "Live Shopify + Meta data, no demo numbers",
  "COD / RTO tracking & true-profit calculator",
  "Daily report notification with PDF download",
  "Separate workspace & login for every client",
];

const STATS = [
  { value: <><Counter end={15} /> min</>, label: "Auto-sync refresh" },
  { value: <Counter end={14} />, label: "Modules in one app" },
  { value: "24×7", label: "Client dashboard access" },
  { value: <Counter end={999} prefix="₹" />, label: "Plans starting / month" },
];

/**
 * MarketingOS product spotlight — placed on the home page right after the
 * hero (before TrustedBy/Services) so the product is the first thing a
 * visitor sees after the agency intro. Styles are fully scoped (mos-*
 * prefix) so no other home section is affected.
 */
export default function MarketingOSSection() {
  return (
    <section className="mos-section" data-testid="marketingos-section">
      <div className="mos-gridbg" />
      <div className="mos-orb mos-orb-a" />
      <div className="mos-orb mos-orb-b" />
      <div className="mos-beam" style={{ left: "16%" }} />
      <div className="mos-beam" style={{ left: "72%" }} />

      <div className="mos-wrap">
        <div className="mos-cols">
          <Reveal className="mos-copy">
            <div className="mos-eyebrow">✦ Our Product · MarketingOS</div>
            <h2>
              Your store, ads &amp;
              <br />
              profit — <span className="mos-grad">one live dashboard.</span>
            </h2>
            <p>
              MarketingOS connects your Shopify store and Meta ads, then shows
              real revenue, ad spend, ROAS, COD/RTO and true profit —
              refreshed every 15 minutes, with a professional daily report
              every morning.
            </p>
            <div className="mos-checks">
              {CHECKS.map((c) => (
                <div className="mos-check" key={c}>
                  <span className="mos-tick">✓</span>
                  {c}
                </div>
              ))}
            </div>
            <div className="mos-btns">
              <Link className="mos-btn" to="/marketingos">
                Explore MarketingOS →
              </Link>
              <a className="mos-btn2" href={APP_URL}>
                Start Free Trial
              </a>
            </div>
            <div className="mos-trial">
              14-day free trial · No card required · Plans from ₹999/month
            </div>
          </Reveal>

          <Reveal className="mos-scene-wrap">
            <DashboardPreview variant="home" />
          </Reveal>
        </div>

        <Reveal className="mos-strip">
          {STATS.map((s) => (
            <div className="mos-stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
