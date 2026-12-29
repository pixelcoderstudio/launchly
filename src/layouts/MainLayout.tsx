import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ScrollToTop } from "../components/ui";
import { useRevealAll } from "../hooks";
import { CommandPalette, CookieConsent, ScrollProgress, useSpotlight } from "../components/enhancements";

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 120); }
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useRevealAll(pathname);
  useSpotlight();
  return (
    <div className="flex min-h-screen flex-col">
      <button onClick={() => { const m = document.getElementById("main"); m?.focus(); m?.scrollIntoView(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo focus:px-4 focus:py-2 focus:text-white">Skip to content</button>
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} key={pathname} className="flex-1 animate-fade-up [animation-duration:.45s]">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
      <CookieConsent />
      <CommandPalette />
    </div>
  );
}
