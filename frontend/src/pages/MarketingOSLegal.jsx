import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/marketingos/MarketingOS.css";
import { Reveal } from "../components/marketingos/shared";

const CONTACT = "admin@itcrista.in";
const UPDATED = "25 December 2026";

const PAGES = {
  privacy: {
    title: "Privacy Policy",
    path: "/marketingos/privacy",
    intro:
      "This Privacy Policy explains what data MarketingOS (operated by ITcrista infoX, “we”, “us”) collects, why we collect it, and the choices you have. MarketingOS is a dashboard for agencies, their clients and single store owners that connects a Shopify or WooCommerce store, a Meta advertising account and Google services to show revenue, ad spend, ROAS, COD/RTO and profit reporting.",
    sections: [
      {
        h: "Data we collect",
        body: [
          "Account data: your name, email address, hashed password, workspace name and role (agency admin, team member or client).",
          "Shopify and WooCommerce store data: orders, order totals, payment and fulfilment status, refunds, products, inventory levels and, where the connected platform provides it, traffic and checkout data from stores you connect. MarketingOS reads this data for reporting. The only changes it makes in your store are actions you explicitly take in MarketingOS, such as marking an order fulfilled or paid, where your connection permits it.",
          "Meta advertising data (read-only): ad account name and ID, campaign, ad set and ad names, ad status, creative thumbnails, headlines and primary text, spend, impressions, reach, frequency, clicks, CTR, CPC, CPM and conversion metrics for ad accounts you connect, using the ads_read permission. We also receive your basic public profile (name and profile ID) through public_profile to identify the connecting account. We do not create, edit or pause your ads.",
          "Google data (read-only, if you connect it): Google Analytics (GA4) sessions, users and conversions for the GA4 property you select, and Google Search Console clicks, impressions, click-through rate, average position and top search queries and pages for the verified site you select. MarketingOS requests only the read-only Google Analytics and Search Console permissions; it does not request Google Ads access.",
          "Creative and support data you provide: creative files or links, folders, comments and approval decisions in Creative Hub, ad launch drafts you prepare, and messages you send to MarketingOS support.",
          "Workspace data you enter: client and team invites, CRM leads, finance cost settings (such as product cost and shipping percentages), report settings and notification preferences.",
          "Technical data: basic logs needed to run and secure the service, such as sync timestamps and error records. We do not use advertising trackers inside the MarketingOS app.",
        ],
      },
      {
        h: "How we use data",
        body: [
          "To provide the dashboard, sync your connected store and ad data (automatically every 15 minutes and on demand), calculate metrics such as blended ROAS and estimated profit, generate daily reports and PDF downloads, and send in-app notifications and account emails such as invites and password resets.",
          "We do not sell your data. We do not use your store or advertising data to advertise to your customers.",
        ],
      },
      {
        h: "Google user data and Limited Use",
        body: [
          "When you connect Google, MarketingOS uses your Google Analytics and Search Console data only to display your own traffic and search performance inside your private MarketingOS workspace and in reports you generate. You choose exactly which GA4 property and which verified Search Console site to connect. MarketingOS never creates, edits or deletes Google Analytics or Search Console data or settings.",
          "MarketingOS's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Google user data is never sold, never used for advertising or profiling, never used to train artificial intelligence models, and never shared with other users or third parties except the service providers listed below, who process it only to run MarketingOS. No human at MarketingOS reads your Google data except with your explicit consent for support, for security purposes, or where required by law.",
          "You can disconnect Google at any time from the Integrations page in MarketingOS, which deletes the stored Google refresh token, or remove MarketingOS from your Google Account third-party access settings. Synced Google metrics are deleted when you delete your workspace or account, as described in our Data Deletion page.",
        ],
      },
      {
        h: "Access tokens and security",
        body: [
          "Shopify and WooCommerce credentials, Meta access tokens and Google refresh tokens are stored encrypted on our server and are never shown in the browser, in reports, or to other workspaces. Each workspace is isolated: a client login can only see its own workspace data, a single store owner sees only their own store, and agency team access is controlled by role.",
          "You can disconnect Shopify, WooCommerce, Meta or Google at any time from the Integrations page, which deletes the stored credential or token for that workspace.",
        ],
      },
      {
        h: "Service providers",
        body: [
          "We use Supabase (managed Postgres database), Railway (application server), Vercel (website and app hosting) and Resend (transactional email) to run MarketingOS. They process data only to provide those services to us, and we do not sell or share your data with anyone else. Data may be processed in data centres outside India, including the United States.",
        ],
      },
      {
        h: "Data retention",
        body: [
          "We keep synced store and advertising data while your workspace is active so reports and history remain available. When a workspace or account is deleted, its data is removed as described in our Data Deletion page. You may request deletion at any time.",
        ],
      },
      {
        h: "Your rights",
        body: [
          `You may ask us to access, correct or delete your personal data, or withdraw a connected integration, by emailing ${CONTACT} from your account email address. We respond to verified requests within 30 days.`,
        ],
      },
      {
        h: "Children",
        body: ["MarketingOS is a business tool and is not intended for anyone under 18."],
      },
      {
        h: "Changes to this policy",
        body: [
          "If we make material changes, we will update this page and the date above, and notify workspace admins by email or in-app notice before the change takes effect.",
        ],
      },
      {
        h: "Contact",
        body: [`Questions about this policy: ${CONTACT}.`],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    path: "/marketingos/terms",
    intro:
      "These Terms govern your use of MarketingOS, operated by ITcrista infoX. By creating an account or using MarketingOS, you agree to these Terms.",
    sections: [
      {
        h: "The service",
        body: [
          "MarketingOS is a reporting dashboard that connects your Shopify or WooCommerce store, Meta advertising account (read-only) and Google services, and presents revenue, orders, ad spend, ROAS, COD/RTO, estimated profit, creative performance, alerts and daily reports. It also lets you prepare ad launch drafts and review creatives; it does not publish ads to Meta. Features may evolve; we will not remove a core paid feature without notice.",
        ],
      },
      {
        h: "Accounts and workspaces",
        body: [
          "You are responsible for your login credentials and for activity in your workspaces. Agency admins are responsible for the clients and team members they invite and for having the right to connect each store and ad account they add. Client users may only access their own workspace.",
        ],
      },
      {
        h: "Trials, plans and billing",
        body: [
          "New workspaces may start with a 14-day free trial; no card is required. Paid plans are priced in Indian rupees per month as shown on the MarketingOS page. Online billing is being rolled out; we will notify you before any charge begins, and you may cancel before billing starts. Fees already paid are non-refundable except where required by law.",
        ],
      },
      {
        h: "Acceptable use",
        body: [
          "You must not connect a store or ad account you do not own or manage, attempt to access another workspace's data, abuse or overload the service, or use MarketingOS to violate Shopify, Meta or applicable law. We may suspend accounts that do so.",
        ],
      },
      {
        h: "Data accuracy",
        body: [
          "Metrics come from Shopify, WooCommerce, Meta and Google and are refreshed automatically, typically every 15 minutes. Figures such as blended ROAS, estimated profit, RTO loss and forecasts are estimates based on the data and cost settings you provide; they are not financial advice and may differ from platform-reported figures. Always verify important decisions against your store and ad account.",
        ],
      },
      {
        h: "Availability",
        body: [
          "We aim to keep MarketingOS available around the clock but do not guarantee uninterrupted service. Sync may be delayed by Shopify, Meta or hosting outages. We will communicate material downtime where practical.",
        ],
      },
      {
        h: "Intellectual property",
        body: [
          "MarketingOS, its software and design belong to ITcrista infoX. Your store, advertising and business data remain yours; you grant us the limited right to process it to provide the service.",
        ],
      },
      {
        h: "Liability",
        body: [
          "To the maximum extent permitted by law, MarketingOS is provided “as is” and our total liability for any claim is limited to the fees you paid us in the three months before the claim. We are not liable for indirect or consequential losses, including lost profits from advertising decisions.",
        ],
      },
      {
        h: "Termination",
        body: [
          "You may stop using MarketingOS and request account deletion at any time. We may terminate accounts that breach these Terms. On termination, data is handled as described in our Data Deletion page.",
        ],
      },
      {
        h: "Governing law and contact",
        body: [
          `These Terms are governed by the laws of India. Questions: ${CONTACT}.`,
        ],
      },
    ],
  },
  "data-deletion": {
    title: "Data Deletion",
    path: "/marketingos/data-deletion",
    intro:
      "You can delete your MarketingOS data at any time. This page explains how, and what happens next.",
    sections: [
      {
        h: "Disconnect a store or ad account",
        body: [
          "In MarketingOS, open Integrations and choose Disconnect for Shopify, WooCommerce, Meta or Google. This immediately deletes the stored credential or access token for that workspace and stops further syncing. Previously synced orders, products and ad metrics remain in your reports until you ask us to delete the workspace data.",
        ],
      },
      {
        h: "Delete a workspace or your account",
        body: [
          `Email ${CONTACT} from your account email address with the subject “Delete my MarketingOS data”, and tell us whether to delete one workspace or your entire account. We will verify the request with the account owner and confirm before deleting.`,
          "Agency admins can request deletion of client workspaces they manage. Client users can request deletion of their own login and data.",
        ],
      },
      {
        h: "What we delete and when",
        body: [
          "Within 30 days of a verified request we delete: account profile and login, workspace memberships and invites, stored Shopify and WooCommerce credentials, Meta tokens and Google refresh tokens, synced orders, products, advertising metrics and Google metrics, creative files, comments and approvals, ad launch drafts, support messages, CRM leads, finance settings, reports, notifications and logs tied to the deleted workspace or account.",
          "Encrypted backups are overwritten on their normal cycle, no later than 90 days after deletion. We may retain minimal records where required by law, such as billing records.",
        ],
      },
      {
        h: "Facebook and Meta data",
        body: [
          "If you connected Facebook, you can also remove MarketingOS from your Facebook settings under Settings → Apps and Websites. Removing the app there revokes Meta's permission; email us as above if you also want the data already synced into MarketingOS deleted.",
        ],
      },
      {
        h: "Google data",
        body: [
          "If you connected Google, disconnecting Google in Integrations deletes the stored Google refresh token and stops further syncing of Google Analytics and Search Console data. You can also remove MarketingOS from your Google Account under Security → Third-party access. Email us as above if you also want the Google metrics already synced into MarketingOS deleted.",
        ],
      },
      {
        h: "Confirmation",
        body: [
          `We email you when deletion is complete. If you do not hear back within 30 days, contact ${CONTACT}.`,
        ],
      },
    ],
  },
};

export default function MarketingOSLegal({ page }) {
  const content = PAGES[page] || PAGES.privacy;
  return (
    <main className="mos-page" data-testid={`marketingos-${page}`}>
      <Helmet>
        <title>{content.title} — MarketingOS by ITcrista</title>
        <meta
          name="description"
          content={`${content.title} for MarketingOS, the Shopify and Meta ads dashboard by ITcrista infoX.`}
        />
        <link rel="canonical" href={`https://itcrista.in${content.path}`} />
      </Helmet>
      <div className="mos-gridbg" />
      <div className="mos-wrap">
        <Reveal className="mos-legal">
          <div className="mos-eyebrow">MarketingOS · Legal</div>
          <h1>{content.title}</h1>
          <div className="mos-updated">Last updated: {UPDATED}</div>
          <p>{content.intro}</p>
          {content.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.body.map((line) => (
                <p key={line.slice(0, 48)}>{line}</p>
              ))}
            </div>
          ))}
          <div className="mos-legal-card">
            <b>Need help?</b>
            <p>
              Email us at <a href={`mailto:${CONTACT}`}>{CONTACT}</a> and we
              will respond within 30 days.
            </p>
          </div>
          <div className="mos-legal-links">
            <Link className="mos-chip" to="/marketingos">← MarketingOS</Link>
            <Link className="mos-chip" to="/marketingos/privacy">Privacy Policy</Link>
            <Link className="mos-chip" to="/marketingos/terms">Terms</Link>
            <Link className="mos-chip" to="/marketingos/data-deletion">Data Deletion</Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
