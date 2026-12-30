import { useEffect, lazy, Suspense } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CustomWebsiteDevelopment from "./pages/CustomWebsiteDevelopment";
import ShopifyDevelopment from "./pages/ShopifyDevelopment";
import WordPressDevelopment from "./pages/WordPressDevelopment";
import SpeedOptimization from "./pages/SpeedOptimization";
import MaintenanceSupport from "./pages/MaintenanceSupport";
import UIUXDesign from "./pages/UIUXDesign";
import BlogArticle from "./pages/BlogArticle";
import ShopifyVsWordPress from "./pages/ShopifyVsWordPress";
import Blogs from "./pages/Blogs";
import WebsiteLosingCustomers from "./pages/Blogs/WebsiteLosingCustomers";
import HowToChoose from "./pages/Blogs/HowToChoose";
import Websitemistakes from "./pages/Blogs/Websitemistakes";
import TechnicalSEOChecklist from "./pages/Blogs/TechnicalSEOChecklist";
import AIPowered from "./pages/Blogs/AIPowered";
import ContactFloatingButton from "./components/ContactFloatingButton";
import WebsiteGetsTrafficButNoLeads from "./pages/Blogs/WebsiteGetsTrafficButNoLeads";
import ShopifyWebsiteCostIndia from "./pages/Blogs/ShopifyWebsiteCostIndia";
import ShopifySpeedOptimization from "./pages/Blogs/ShopifySpeedOptimization";
import ShopifyStoreMigration from "./pages/Blogs/ShopifyStoreMigration";
import ShopifyRedesignCostIndia from "./pages/Blogs/ShopifyRedesignCostIndia";
import HireShopifyDeveloperIndia from "./pages/Blogs/HireShopifyDeveloperIndia";
// Code-split: MarketingOS product/legal pages (incl. the dashboard image
// and MarketingOS.css) load only on /marketingos* routes, keeping them out
// of the main bundle every visitor downloads on first load.
const MarketingOS = lazy(() => import("./pages/MarketingOS"));
const MarketingOSLegal = lazy(() => import("./pages/MarketingOSLegal"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App bg-[#071120] text-white min-h-screen">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Suspense fallback={<div style={{ minHeight: "60vh" }} aria-hidden="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/custom-website-development"  element={<CustomWebsiteDevelopment />}/>
          <Route path="/services/shopify-development" element={<ShopifyDevelopment />} />
          <Route path="/services/wordpress-development" element={<WordPressDevelopment />} />
          <Route path="/services/speed-optimization" element={<SpeedOptimization />} />
          <Route path="/services/maintenance-support" element={<MaintenanceSupport />} />
          <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
          <Route path="/blog/custom-website-development-guide" element={<BlogArticle />} />
          <Route path="/blog/shopify-vs-wordpress" element={<ShopifyVsWordPress />} />
          <Route path="/blog/websitelosingcustomers" element={<WebsiteLosingCustomers />} />   
          <Route path="/blog/how-to-choose-the-right-web-development-agency-2026" element={<HowToChoose />} />   
          <Route path="/blog/25-website-mistakes-that-hurt-google-rankings" element={<Websitemistakes />} />   
          <Route path="/blog/technical-seo-checklist-for-business-websites" element={<TechnicalSEOChecklist />} /> 
          <Route path="/blog/ai-powered-web-development" element={<AIPowered />} /> 
          <Route path="/blog/website-gets-traffic-but-no-leads" element={<WebsiteGetsTrafficButNoLeads />} /> 
          <Route path="/blog/shopify-website-development-cost-india" element={<ShopifyWebsiteCostIndia />} />
          <Route path="/blog/shopify-speed-optimization-guide" element={<ShopifySpeedOptimization />} />
          <Route path="/blog/shopify-store-migration-guide" element={<ShopifyStoreMigration />} />
          <Route path="/blog/shopify-store-redesign-cost-india" element={<ShopifyRedesignCostIndia />} />
          <Route path="/blog/hire-shopify-developer-in-india" element={<HireShopifyDeveloperIndia />} />
          <Route path="/blog" element={<Navigate to="/blogs" replace />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/marketingos" element={<MarketingOS />} />
          <Route path="/marketingos/privacy" element={<MarketingOSLegal page="privacy" />} />
          <Route path="/marketingos/terms" element={<MarketingOSLegal page="terms" />} />
          <Route path="/marketingos/data-deletion" element={<MarketingOSLegal page="data-deletion" />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
        <Footer />
   <ContactFloatingButton />   {/* ← add this line */}
      </BrowserRouter>
    </div>
  );
}


export default App;
