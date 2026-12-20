import { useEffect, useRef, useState } from "react";

export const APP_URL =
  "https://marketingos-rajatbharawa-5910s-projects.vercel.app/";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll-reveal wrapper (IntersectionObserver, like the approved mockup). */
export function Reveal({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`mos-reveal${shown ? " mos-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

/* Animated counter (en-IN formatting, respects reduced motion). */
export function Counter({ end, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) {
      setValue(end);
      return undefined;
    }
    let raf;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end]);
  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const SIDE_ITEMS = [
  "Overview", "Sales", "Orders", "Returns", "Ads",
  "CRM", "Clients", "Reports", "Finance", "AI Advisor",
];

/**
 * 3D-tilt dashboard preview with parallax floating glass cards.
 * variant "home": rotateY(-13deg) rotateX(6deg), revenue line chart, order rows.
 * variant "page": rotateX(9deg) rotateY(-7deg), animated bars, 4 KPIs.
 */
export function DashboardPreview({ variant = "home" }) {
  const sceneRef = useRef(null);
  const dashRef = useRef(null);
  const floatRefs = useRef([]);
  const isPage = variant === "page";
  const baseTransform = isPage
    ? "rotateX(9deg) rotateY(-7deg)"
    : "rotateY(-13deg) rotateX(6deg)";

  const onMove = (e) => {
    if (reducedMotion()) return;
    const scene = sceneRef.current;
    const dash = dashRef.current;
    if (!scene || !dash) return;
    const r = scene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    dash.style.transform = isPage
      ? `rotateX(${9 - y * 13}deg) rotateY(${-7 + x * 15}deg)`
      : `rotateY(${-13 + x * 16}deg) rotateX(${6 - y * 13}deg) translateZ(0)`;
    floatRefs.current.forEach((f, i) => {
      if (f) f.style.translate = `${x * (14 + i * 9)}px ${y * (10 + i * 7)}px`;
    });
  };
  const onLeave = () => {
    if (dashRef.current) dashRef.current.style.transform = baseTransform;
    floatRefs.current.forEach((f) => {
      if (f) f.style.translate = "0 0";
    });
  };
  const setFloat = (i) => (el) => {
    floatRefs.current[i] = el;
  };

  return (
    <div
      className={`mos-scene${isPage ? " mos-scene-center" : ""}`}
      ref={sceneRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
    >
      <div className="mos-shadow-ellipse" />
      <div className="mos-dash" ref={dashRef} style={{ transform: baseTransform }}>
        <div className="mos-dash-head">
          <div className="mos-dots">
            <i style={{ background: "#F87171" }} />
            <i style={{ background: "#FBBF24" }} />
            <i style={{ background: "#34D399" }} />
          </div>
          <div className="mos-dash-title">
            Marketing<span>OS</span> · {isPage ? "Agency Suite" : "Overview"}
          </div>
          <div className="mos-live">● LIVE SYNC{isPage ? " · 15 MIN" : ""}</div>
        </div>
        <div className="mos-dash-body">
          <div className="mos-side">
            {(isPage ? SIDE_ITEMS : SIDE_ITEMS.slice(0, 8)).map((item, i) => (
              <div key={item} className={`mos-m${i === 0 ? " mos-on" : ""}`}>
                {item}
              </div>
            ))}
          </div>
          <div className="mos-main">
            <div className="mos-kpis">
              <div className="mos-kpi">
                <small>Revenue</small>
                <b><Counter end={2180} prefix="₹" /></b>
                <em>▲ live from Shopify</em>
              </div>
              <div className="mos-kpi">
                <small>Orders</small>
                <b><Counter end={2} /></b>
                <em>{isPage ? "COD + Prepaid split" : "COD + Prepaid"}</em>
              </div>
              <div className="mos-kpi">
                <small>Ad Spend</small>
                <b><Counter end={0} prefix="₹" /></b>
                <em>Meta connected</em>
              </div>
              {isPage && (
                <div className="mos-kpi">
                  <small>Products</small>
                  <b><Counter end={3} /></b>
                  <em>Stock alerts on</em>
                </div>
              )}
            </div>

            {isPage ? (
              <div className="mos-chart">
                <div className="mos-chart-head">
                  <span>Revenue — last 7 days</span>
                  <span className="mos-accent">Auto-synced</span>
                </div>
                <div className="mos-bars">
                  {[34, 48, 42, 63, 57, 82, 100].map((h, i) => (
                    <div
                      key={h}
                      className="mos-bar"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="mos-chart">
                  <div className="mos-chart-head">
                    <span>Revenue trend</span>
                    <span className="mos-accent">Last 7 days</span>
                  </div>
                  <svg width="100%" height="104" viewBox="0 0 460 104" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="mos-lg" x1="0" x2="1">
                        <stop offset="0" stopColor="#06B6D4" />
                        <stop offset=".55" stopColor="#3B82F6" />
                        <stop offset="1" stopColor="#7C3AED" />
                      </linearGradient>
                      <linearGradient id="mos-ag" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#3B82F6" stopOpacity=".38" />
                        <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,86 C60,80 92,58 140,62 C190,66 220,40 272,44 C324,48 352,22 404,26 L460,12 L460,104 L0,104 Z" fill="url(#mos-ag)" />
                    <path d="M0,86 C60,80 92,58 140,62 C190,66 220,40 272,44 C324,48 352,22 404,26 L460,12" fill="none" stroke="url(#mos-lg)" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="404" cy="26" r="5.5" fill="#7C3AED" stroke="#fff" strokeWidth="2" />
                  </svg>
                </div>
                <div className="mos-rows">
                  <div className="mos-row">
                    <span>Order <b>#1001</b> · COD</span>
                    <span><b>₹1,635</b> &nbsp;<span className="mos-badge">PAID</span></span>
                  </div>
                  <div className="mos-row">
                    <span>Order <b>#1002</b> · Prepaid</span>
                    <span><b>₹545</b> &nbsp;<span className="mos-badge">FULFILLED</span></span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mos-float mos-f-roas" ref={setFloat(0)}>
        <small>Blended ROAS</small>
        <b>Live</b>
        <em>Revenue ÷ Ad Spend</em>
      </div>
      {isPage ? (
        <div className="mos-float mos-f-profit" ref={setFloat(1)}>
          <small>True Profit</small>
          <b>After costs</b>
          <em>COGS · Shipping · RTO</em>
        </div>
      ) : (
        <div className="mos-float mos-f-cod" ref={setFloat(1)}>
          <small>COD / RTO</small>
          <b>Tracked</b>
          <em>Loss estimate included</em>
        </div>
      )}
      <div className="mos-float mos-f-report" ref={setFloat(2)}>
        <div className="mos-ic">▦</div>
        <div>
          <small>Daily Report</small>
          <b>Ready · PDF</b>
          <em>{isPage ? "Notification every morning" : "Every morning, 9:00 AM"}</em>
        </div>
      </div>
    </div>
  );
}
