import { HashRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { DemoDataProvider } from "./context/DemoDataContext";
import MainLayout from "./layouts/MainLayout";
import { Preloader } from "./components/enhancements";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Features from "./pages/Features";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import CaseStudies, { CaseStudyDetail } from "./pages/CaseStudies";
import Integrations from "./pages/Integrations";
import Blog, { ArticleDetail } from "./pages/Blog";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { DemoOverview, DemoProjects, DemoProjectDetail, DemoTasks, DemoAnalytics, DemoTeam, DemoCalendar } from "./pages/demo/Demo";

// HashRouter is used so the single-file build works on any static host without rewrites.
export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <DemoDataProvider>
            <Preloader />
            <HashRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="product" element={<Product />} />
                  <Route path="features" element={<Features />} />
                  <Route path="solutions" element={<Solutions />} />
                  <Route path="industries" element={<Industries />} />
                  <Route path="pricing" element={<Pricing />} />
                  <Route path="about" element={<About />} />
                  <Route path="customers" element={<CaseStudies />} />
                  <Route path="customers/:slug" element={<CaseStudyDetail />} />
                  <Route path="integrations" element={<Integrations />} />
                  <Route path="blog" element={<Blog />} />
                  <Route path="blog/:slug" element={<ArticleDetail />} />
                  <Route path="faq" element={<FAQ />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
                <Route path="signin" element={<Auth mode="signin" />} />
                <Route path="signup" element={<Auth mode="signup" />} />
                <Route path="demo" element={<DashboardLayout />}>
                  <Route index element={<DemoOverview />} />
                  <Route path="projects" element={<DemoProjects />} />
                  <Route path="projects/:id" element={<DemoProjectDetail />} />
                  <Route path="tasks" element={<DemoTasks />} />
                  <Route path="analytics" element={<DemoAnalytics />} />
                  <Route path="team" element={<DemoTeam />} />
                  <Route path="calendar" element={<DemoCalendar />} />
                </Route>
              </Routes>
            </HashRouter>
          </DemoDataProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
