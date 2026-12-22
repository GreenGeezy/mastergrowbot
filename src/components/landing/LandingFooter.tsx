import { Link } from 'react-router-dom';
import { AI_GROW_GUIDE_PAPERBACK_URL, GROW_TECH_URL } from './ctaLinks';
import { webProLive } from '@/lib/webPro';

export default function LandingFooter() {
  return (
    <footer className="relative z-10 py-10 px-4 sm:px-6 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/65 font-sans">
        <p>© {new Date().getFullYear()} AGCOM SOLUTIONS LLC. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <Link to={GROW_TECH_URL} data-cta-location="footer:growtech" className="hover:text-landing-green transition-colors">
            Shop GrowTech
          </Link>
          <Link to="/vpd-app" data-cta-location="footer:vpd-app" className="hover:text-landing-green transition-colors">VPD app</Link>
          <Link to="/edibles" data-cta-location="footer:edibles" className="hover:text-landing-green transition-colors">Edibles app</Link>
          <Link to="/books" data-cta-location="footer:books" className="hover:text-landing-green transition-colors">Books</Link>
          <Link to="/about" className="hover:text-white/75 transition-colors">About</Link>
          <Link to="/grow-guides" className="hover:text-white/75 transition-colors">
            Grow Guides
          </Link>
          <Link to="/vpd-calculator" className="hover:text-white/75 transition-colors">
            VPD Calculator
          </Link>
          <Link to="/grow-light-calculator" className="hover:text-white/75 transition-colors">
            Grow Light Calculator
          </Link>
          <Link to="/cannabis-symptom-checker" className="hover:text-white/75 transition-colors">
            Symptom Checker
          </Link>
          <Link to="/edible-recipe-finder" className="hover:text-white/75 transition-colors">
            Edible Recipe Finder
          </Link>
          <Link to="/edible-dosage-calculator" className="hover:text-white/75 transition-colors">
            Edible Dosage Calculator
          </Link>
          {webProLive && (
            <Link to="/pro" data-cta-location="footer:web-pro" className="hover:text-white/75 transition-colors">
              Web Pro
            </Link>
          )}
          <a
            href={AI_GROW_GUIDE_PAPERBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The AI Grow Guide on Amazon, opens in new tab"
            data-cta-location="footer:amazon-book"
            className="hover:text-white/75 transition-colors"
          >
            Books on Amazon
          </a>
          <Link to="/contact" className="hover:text-white/75 transition-colors">
            Contact
          </Link>
          <Link to="/privacy-policy" className="hover:text-white/75 transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="hover:text-white/75 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
