import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { webProLive } from '@/lib/webPro';
import InfuseKitButton from './InfuseKitButton';
import { AmazonSmileMark } from './AmazonTrustCta';

type NavLink = { label: string; to: string; badge?: string; amazonAccent?: boolean };

// "Edibles" and the InfuseKit header button promote the InfuseKit app.
// The GrowTech store stays reachable through the mobile menu and the footer.
const navLinksBefore: NavLink[] = [
  { label: 'Edibles', to: '/edibles', badge: 'New' },
  { label: 'App', to: '/' },
];

// One "Free Tools" menu item holds every tool, so new tools never add a top-level item.
// Each tool keeps its own descriptive link text on every page.
export const freeTools: (NavLink & { blurb: string })[] = [
  { label: 'VPD Calculator', to: '/vpd-calculator', blurb: 'Leaf VPD and chart by growth stage' },
  { label: 'Grow Light Calculator', to: '/grow-light-calculator', blurb: 'DLI, PPFD and light hours' },
  { label: 'Symptom Checker', to: '/cannabis-symptom-checker', blurb: 'Yellow leaves, spots, curling, drooping' },
  { label: 'Edible Recipe Finder', to: '/edible-recipe-finder', blurb: 'Vegan, keto, gluten-free and allergy-friendly edibles' },
  { label: 'Edible Dosage Calculator', to: '/edible-dosage-calculator', blurb: 'THC and CBD mg per tbsp and per piece' },
];

const navLinksAfter: NavLink[] = [
  { label: 'Guides', to: '/grow-guides' },
  { label: 'Books', to: '/books', amazonAccent: true },
];

const desktopLinkClass = 'group inline-flex items-center gap-1.5 text-sm font-medium text-white/62 transition hover:text-white';
const mobileLinkClass = 'flex items-center justify-between border-b border-white/[0.08] py-5 text-2xl font-semibold tracking-tight text-white';

export default function LandingNav({ growTechMode = false, onMenuOpenChange }: { growTechMode?: boolean; onMenuOpenChange?: (open: boolean) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const changeMenu = (open: boolean) => { setMenuOpen(open); onMenuOpenChange?.(open); };
  const navAppStoreUrl = '/#download';
  const mobileNavAppStoreUrl = '/#download';

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.07] bg-black/72 px-4 backdrop-blur-2xl sm:px-6">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="MasterGrowbot AI home">
          <img src="/images/app-icon.png" alt="" className="h-9 w-9 rounded-xl shadow-[0_0_24px_rgba(126,34,206,0.32)]" width={36} height={36} />
          <span className="text-sm font-bold tracking-[-0.01em] text-white font-sans sm:text-base">MasterGrowbot <span className="text-landing-green">AI</span></span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {navLinksBefore.map((link) => link.badge ? (
            <Link key={link.to} to={link.to} data-cta-location="navigation:edibles" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#c8f31d] transition hover:text-white">
              {link.label}
              <span className="rounded-full bg-[#c8f31d] px-1.5 py-0.5 text-[10px] font-black uppercase leading-none tracking-wide text-[#22082a]">{link.badge}</span>
            </Link>
          ) : (
            <Link key={link.to} to={link.to} className={desktopLinkClass}>{link.label}</Link>
          ))}

          <div className="group/tools relative">
            <button type="button" className={`${desktopLinkClass} cursor-default`} aria-haspopup="true">
              Free Tools <ChevronDown className="h-3.5 w-3.5 transition group-hover/tools:rotate-180 group-focus-within/tools:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition group-hover/tools:visible group-hover/tools:opacity-100 group-focus-within/tools:visible group-focus-within/tools:opacity-100">
              <div className="rounded-2xl border border-white/10 bg-[#050806] p-2 shadow-2xl">
                {freeTools.map((tool) => (
                  <Link key={tool.to} to={tool.to} className="block rounded-xl px-3 py-2.5 transition hover:bg-white/[0.06]">
                    <span className="block text-sm font-semibold text-white">{tool.label}</span>
                    <span className="block text-xs text-white/50">{tool.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinksAfter.map((link) =>
            link.amazonAccent ? (
              <Link
                key={link.to}
                to={link.to}
                data-cta-location="navigation:books"
                className="group inline-flex items-center gap-1.5 rounded-full border border-landing-green/35 bg-landing-green/10 px-3 py-1 text-sm font-semibold text-white transition hover:border-[#FFD26A]/60 hover:bg-landing-green/18"
              >
                <AmazonSmileMark className="h-3.5 w-4 text-[#FFD26A] transition group-hover:text-landing-green" />
                <span>{link.label}</span>
              </Link>
            ) : (
              <Link key={link.to} to={link.to} className={desktopLinkClass}>{link.label}</Link>
            )
          )}
          {webProLive && (
            <Link to="/pro" data-cta-location="navigation:web-pro" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-landing-green transition hover:text-landing-green-glow">
              Web Pro
            </Link>
          )}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          {growTechMode ? (
            <a href="/grow-tech#grow-light" className="group inline-flex items-center gap-2 rounded-full bg-landing-green px-5 py-2.5 text-sm font-black text-black hover:bg-landing-green-glow">
              Explore the light <ArrowRight className="h-4 w-4" />
            </a>
          ) : (
            <>
              <InfuseKitButton ctaLocation="navigation:infusekit" />
              <a href={navAppStoreUrl} data-cta-location="navigation:stores" className="group inline-flex items-center gap-2 rounded-full bg-landing-green px-5 py-2.5 text-sm font-black text-black shadow-[0_0_28px_rgba(29,185,84,0.24)] transition hover:-translate-y-0.5 hover:bg-landing-green-glow">
                Get the App <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {!growTechMode && <InfuseKitButton ctaLocation="mobile-header:infusekit" className="sm:hidden" />}
          <button type="button" onClick={() => changeMenu(true)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 text-white" aria-label="Open navigation menu" aria-expanded={menuOpen}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-[100] min-h-svh overflow-y-auto bg-[#010302]/[0.98] px-5 py-5 backdrop-blur-2xl lg:hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">MasterGrowbot <span className="text-landing-green">AI</span></span>
            <button type="button" onClick={() => changeMenu(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white" aria-label="Close navigation menu"><X className="h-5 w-5" /></button>
          </div>
          <div className="mt-10 flex flex-col">
            {navLinksBefore.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => changeMenu(false)} data-cta-location={link.badge ? 'mobile-navigation:edibles' : undefined} className={mobileLinkClass}>
                <span className="inline-flex items-center gap-2.5">
                  <span className={link.badge ? 'text-[#c8f31d]' : undefined}>{link.label}</span>
                  {link.badge && <span className="rounded-full bg-[#c8f31d] px-2 py-1 text-[11px] font-black uppercase leading-none tracking-wide text-[#22082a]">{link.badge}</span>}
                </span>
                <ArrowRight className="h-5 w-5 text-landing-green" />
              </Link>
            ))}
            <div className="border-b border-white/[0.08] py-5">
              <p className="text-2xl font-semibold tracking-tight text-white">Free Tools</p>
              <div className="mt-3 flex flex-col gap-1">
                {freeTools.map((tool) => (
                  <Link key={tool.to} to={tool.to} onClick={() => changeMenu(false)} className="flex items-center justify-between rounded-xl py-2.5 text-lg font-medium text-white/80">
                    {tool.label}<ArrowRight className="h-4 w-4 text-landing-green" />
                  </Link>
                ))}
              </div>
            </div>
            {navLinksAfter.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-cta-location={link.amazonAccent ? 'mobile-navigation:books' : undefined}
                onClick={() => changeMenu(false)}
                className={mobileLinkClass}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span>{link.label}</span>
                  {link.amazonAccent && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FFD26A]/45 bg-[#FFD26A]/15 px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-[#FFD26A]">
                      <AmazonSmileMark className="h-3 w-3.5 text-[#FFD26A]" />
                      <span>Amazon</span>
                    </span>
                  )}
                </span>
                <ArrowRight className="h-5 w-5 text-landing-green" />
              </Link>
            ))}
            {webProLive && (
              <Link to="/pro" data-cta-location="mobile-navigation:web-pro" onClick={() => changeMenu(false)} className={mobileLinkClass}>
                Web Pro<ArrowRight className="h-5 w-5 text-landing-green" />
              </Link>
            )}
            <Link to="/grow-tech" data-cta-location="mobile-navigation:growtech" onClick={() => changeMenu(false)} className={mobileLinkClass}>
              Shop GrowTech<ArrowRight className="h-5 w-5 text-landing-green" />
            </Link>
          </div>
          {growTechMode ? (
            <Link to="/grow-tech#grow-light" onClick={() => changeMenu(false)} className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-landing-green px-6 py-4 text-base font-black text-black">Explore the light <ArrowRight className="h-4 w-4" /></Link>
          ) : (
            <a href={mobileNavAppStoreUrl} onClick={() => changeMenu(false)} data-cta-location="mobile-navigation:stores" className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-landing-green px-6 py-4 text-base font-black text-black">Choose your app store <ArrowRight className="h-4 w-4" /></a>
          )}
        </div>
      ) : null}
    </nav>
  );
}
