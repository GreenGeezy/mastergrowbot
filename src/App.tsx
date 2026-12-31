
import { Suspense, lazy, useEffect } from "react";
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { publicPageLoaders, type InitialPage } from '@/lib/publicRoutes';
import RouteLoadBoundary from './components/RouteLoadBoundary';
import SurfaceLight from './components/three-d/SurfaceLight';
import { captureGrowTechAttribution } from "@/lib/growTechAttribution";

function CampaignCapture() {
  const location = useLocation();
  useEffect(() => { captureGrowTechAttribution(); }, [location.search]);
  return null;
}

// Lazy load all page components
const LazyIndex = lazy(publicPageLoaders.Index);
const LazyGrowWeek = lazy(publicPageLoaders.GrowWeek);
const LazyNewsletter = lazy(publicPageLoaders.Newsletter);
const LazyPrivacyPolicy = lazy(publicPageLoaders.PrivacyPolicy);
const LazyTermsOfService = lazy(publicPageLoaders.TermsOfService);
const LazyGrowGuidesHub = lazy(publicPageLoaders.GrowGuidesHub);
const LazyGrowGuideArticle = lazy(publicPageLoaders.GrowGuideArticle);
const LazyVPDCalculator = lazy(publicPageLoaders.VPDCalculator);
const LazyGrowLightCalculator = lazy(publicPageLoaders.GrowLightCalculator);
const LazySymptomChecker = lazy(publicPageLoaders.SymptomChecker);
const LazyContact = lazy(publicPageLoaders.Contact);
const LazyGrowTech = lazy(publicPageLoaders.GrowTech);
const GrowTechCheckout = lazy(() => import("@/pages/GrowTechCheckout"));
const GrowTechThankYou = lazy(() => import("@/pages/GrowTechThankYou"));
const WhopEmbedTest = lazy(() => import("@/pages/WhopEmbedTest"));
const CheckoutDiagnostics = lazy(() => import("@/pages/CheckoutDiagnostics"));
const LazyAbout = lazy(publicPageLoaders.About);
const LazyBooks = lazy(publicPageLoaders.Books);
const LazyWebPro = lazy(publicPageLoaders.WebPro);
const LazyEdibles = lazy(publicPageLoaders.Edibles);
const LazyVpdApp = lazy(publicPageLoaders.VpdApp);
const LazyEdibleRecipeFinder = lazy(publicPageLoaders.EdibleRecipeFinder);
const LazyEdibleDosageCalculator = lazy(publicPageLoaders.EdibleDosageCalculator);
const YouTubeRouter = lazy(() => import("@/pages/YouTubeRouter"));
const AuthCallback = lazy(() => import("@/pages/AuthCallback"));
const PlaybookCheckout = lazy(() => import("@/pages/PlaybookCheckout"));
const PlaybookThankYou = lazy(() => import("@/pages/PlaybookThankYou"));
const AIStrategyIntake = lazy(() => import("@/pages/AIStrategyIntake"));

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const LazyLensKit = lazy(publicPageLoaders.LensKit);
function LegacyRedirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={to + search + hash} replace />;
}

const App = ({ initialPage }: { initialPage?: InitialPage }) => {
  const location = useLocation();
  const Index = initialPage?.key === 'Index' ? initialPage.component : LazyIndex;
  const GrowWeek = initialPage?.key === 'GrowWeek' ? initialPage.component : LazyGrowWeek;
  const Newsletter = initialPage?.key === 'Newsletter' ? initialPage.component : LazyNewsletter;
  const GrowGuidesHub = initialPage?.key === 'GrowGuidesHub' ? initialPage.component : LazyGrowGuidesHub;
  const GrowGuideArticle = initialPage?.key === 'GrowGuideArticle' ? initialPage.component : LazyGrowGuideArticle;
  const GrowTech = initialPage?.key === 'GrowTech' ? initialPage.component : LazyGrowTech;
  const VPDCalculator = initialPage?.key === 'VPDCalculator' ? initialPage.component : LazyVPDCalculator;
  const GrowLightCalculator = initialPage?.key === 'GrowLightCalculator' ? initialPage.component : LazyGrowLightCalculator;
  const SymptomChecker = initialPage?.key === 'SymptomChecker' ? initialPage.component : LazySymptomChecker;
  const About = initialPage?.key === 'About' ? initialPage.component : LazyAbout;
  const Books = initialPage?.key === 'Books' ? initialPage.component : LazyBooks;
  const WebPro = initialPage?.key === 'WebPro' ? initialPage.component : LazyWebPro;
  const Edibles = initialPage?.key === 'Edibles' ? initialPage.component : LazyEdibles;
  const VpdApp = initialPage?.key === 'VpdApp' ? initialPage.component : LazyVpdApp;
  const EdibleRecipeFinder = initialPage?.key === 'EdibleRecipeFinder' ? initialPage.component : LazyEdibleRecipeFinder;
  const EdibleDosageCalculator = initialPage?.key === 'EdibleDosageCalculator' ? initialPage.component : LazyEdibleDosageCalculator;
  const LensKit = initialPage?.key === 'LensKit' ? initialPage.component : LazyLensKit;
  const Contact = initialPage?.key === 'Contact' ? initialPage.component : LazyContact;
  const PrivacyPolicy = initialPage?.key === 'PrivacyPolicy' ? initialPage.component : LazyPrivacyPolicy;
  const TermsOfService = initialPage?.key === 'TermsOfService' ? initialPage.component : LazyTermsOfService;
  return (
    <TooltipProvider>
      <SurfaceLight />
      <Toaster />
      <Sonner />
      <>
        <CampaignCapture />
        <RouteLoadBoundary key={location.pathname} pathname={location.pathname}>
        <Routes>
          <Route path="/cannabis-grow-calendar" element={<Suspense fallback={<LoadingSpinner />}><GrowWeek /></Suspense>} />
          {/* Home Grow Fieldnotes moved here in Nov 2026. Vercel also redirects it; this covers in-app navigation. */}
          <Route path="/home-grow-journal" element={<LegacyRedirect to="/cannabis-grow-calendar" />} />
          <Route path="/newsletter" element={<Suspense fallback={<LoadingSpinner />}><Newsletter /></Suspense>} />
          <Route path="/" element={<Suspense fallback={<LoadingSpinner />}><Index /></Suspense>} />
          <Route path="/grow-tech/apexel-macro-lens-kit" element={<Suspense fallback={<LoadingSpinner />}><LensKit /></Suspense>} />
          <Route
            path="/privacy-policy"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <PrivacyPolicy />
              </Suspense>
            }
          />
          <Route
            path="/terms-of-service"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <TermsOfService />
              </Suspense>
            }
          />
          <Route
            path="/grow-guides"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowGuidesHub />
              </Suspense>
            }
          />
          <Route
            path="/grow-guides/:slug"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowGuideArticle />
              </Suspense>
            }
          />
          <Route
            path="/vpd-calculator"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <VPDCalculator />
              </Suspense>
            }
          />
          <Route
            path="/grow-light-calculator"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowLightCalculator />
              </Suspense>
            }
          />
          <Route
            path="/cannabis-symptom-checker"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <SymptomChecker />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="/grow-tech"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowTech />
              </Suspense>
            }
          />
          <Route
            path="/grow-tech/thank-you"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowTechThankYou />
              </Suspense>
            }
          />
          <Route
            path="/grow-tech/checkout/:productSlug"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <GrowTechCheckout />
              </Suspense>
            }
          />
          <Route
            path="/whop-embed-test"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <WhopEmbedTest />
              </Suspense>
            }
          />
          <Route
            path="/checkout-diagnostics"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <CheckoutDiagnostics />
              </Suspense>
            }
          />
          <Route path="/about" element={<Suspense fallback={<LoadingSpinner />}><About /></Suspense>} />
          <Route path="/pro" element={<Suspense fallback={<LoadingSpinner />}><WebPro /></Suspense>} />
          <Route path="/vpd-app" element={<Suspense fallback={<LoadingSpinner />}><VpdApp /></Suspense>} />
          <Route path="/edibles" element={<Suspense fallback={<LoadingSpinner />}><Edibles /></Suspense>} />
          <Route path="/edible-recipe-finder" element={<Suspense fallback={<LoadingSpinner />}><EdibleRecipeFinder /></Suspense>} />
          <Route path="/edible-dosage-calculator" element={<Suspense fallback={<LoadingSpinner />}><EdibleDosageCalculator /></Suspense>} />
          <Route path="/yt" element={<Suspense fallback={<LoadingSpinner />}><YouTubeRouter /></Suspense>} />
          <Route path="/auth/callback" element={<Suspense fallback={<LoadingSpinner />}><AuthCallback /></Suspense>} />
          <Route path="/books" element={<Suspense fallback={<LoadingSpinner />}><Books /></Suspense>} />
          <Route path="/playbooks" element={<LegacyRedirect to="/books" />} />
          <Route path="/playbooks/checkout" element={<Suspense fallback={<LoadingSpinner />}><PlaybookCheckout /></Suspense>} />
          <Route path="/playbooks/thank-you" element={<Suspense fallback={<LoadingSpinner />}><PlaybookThankYou /></Suspense>} />
          <Route
            path="/ai-strategy"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <Navigate to="/about" replace />
              </Suspense>
            }
          />
          <Route
            path="/ai-strategy/book"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <Navigate to="/about" replace />
              </Suspense>
            }
          />
          <Route
            path="/ai-strategy/intake"
            element={
              <Suspense fallback={<LoadingSpinner />}>
                <AIStrategyIntake />
              </Suspense>
            }
          />
          <Route path="/playbook" element={<LegacyRedirect to="/books" />} />
          <Route path="/playbook/checkout" element={<Navigate to="/playbooks/checkout" replace />} />
          <Route path="/playbook/thank-you" element={<Navigate to="/playbooks/thank-you" replace />} />
          <Route path="*" element={<main className="min-h-screen bg-black p-12 text-white"><h1>Page not found</h1><a href="/">Return to MasterGrowbot</a></main>} />
        </Routes>
        </RouteLoadBoundary>
      </>
      <Analytics beforeSend={(event) => window.mgbAnalyticsSuppressed ? null : event} />
    </TooltipProvider>
  );
};

export default App;
