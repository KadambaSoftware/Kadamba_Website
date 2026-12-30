import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { MotionConfig } from 'framer-motion';
import muiTheme from './styles/muiTheme';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import TheatreCurtainReveal from './components/animations/TheatreCurtainReveal';
import SkyBirdsOverlay from './components/animations/SkyBirdsOverlay';

// Lazy-load inner pages for faster initial mobile load
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const TechnologiesPage = lazy(() => import('./pages/TechnologiesPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center bg-white">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5E7EB] border-t-[#57952D]" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={muiTheme}>
      <MotionConfig reducedMotion="user">
        <TheatreCurtainReveal />
        <SkyBirdsOverlay />
        <BrowserRouter>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/portfolio/:id" element={<ProjectDetailPage />} />
                <Route path="/technologies" element={<TechnologiesPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:id" element={<ArticleDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
