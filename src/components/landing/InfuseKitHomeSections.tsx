import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star } from 'lucide-react';
import './infusekit-home.css';

const INFUSEKIT_APP_STORE = 'https://apps.apple.com/us/app/infusekit-edibles-made-easy/id6826289362';
const appStoreUrl = (content: string) => `${INFUSEKIT_APP_STORE}?utm_source=website&utm_medium=organic&utm_campaign=homepage-infusekit&utm_content=${content}`;

const screens = [
  ['01-first-edible', 'InfuseKit recipe screen with simple steps for homemade cannabis brownies'],
  ['02-butter-and-oil', 'InfuseKit cannabutter and cannabis oil preparation guides'],
  ['03-batch-estimates', 'InfuseKit THC and CBD batch calculator with per-serving estimates'],
  ['04-pantry-recipes', 'InfuseKit pantry scan that turns an ingredient photo into edible recipe ideas'],
  ['05-your-preferences', 'InfuseKit edible recipes filtered for vegan, keto and paleo kitchens'],
  ['06-make-again', 'InfuseKit My Kitchen with saved edible recipes ready to make again'],
] as const;

function DownloadIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11" /><path d="m6.5 10 5.5 5.5 5.5-5.5" /><path d="M5 20h14" /></svg>;
}

/** Two homepage sections that introduce InfuseKit and sell its Pro trial. */
export default function InfuseKitHomeSections() {
  return (
    <>
      {/* 1. Introduce the app: harvest to kitchen */}
      <section id="infusekit" className="premium-wrap ihk-intro" aria-labelledby="ihk-intro-title">
        <div className="ihk-intro-media">
          <img className="ihk-intro-photo" src="/images/infusekit/brownies-portrait.webp" width={840} height={1050} loading="lazy" alt="Homemade cannabis brownies made with the InfuseKit edibles app" />
          <img className="ihk-intro-phone" src="/images/infusekit/infusekit-01-first-edible.webp" width={540} height={1174} loading="lazy" alt="InfuseKit app recipe screen for box-mix brownies with simple steps" />
          <div className="ihk-intro-chip" aria-hidden="true">
            <span className="ihk-chip-icon">✦</span>
            <span><small>Batch estimate</small><b>THC &amp; CBD per piece</b></span>
          </div>
        </div>
        <div className="ihk-intro-copy">
          <p className="ihk-eyebrow"><span className="ihk-new">New</span> InfuseKit for iPhone and iPad</p>
          <h2 id="ihk-intro-title">You grew it.<br /><em>Now make edibles with it.</em></h2>
          <p className="ihk-lede">InfuseKit is the new edibles app from the makers of MasterGrowbot AI. Turn your harvest into cannabutter, brownies and more with clear steps and a THC and CBD estimate for every batch.</p>
          <ul className="ihk-list">
            <li><Check size={17} aria-hidden="true" />Cannabutter and oil guides with built-in timers</li>
            <li><Check size={17} aria-hidden="true" />THC and CBD estimates for the batch and each piece</li>
            <li><Check size={17} aria-hidden="true" />Vegan, keto and gluten-free recipe options</li>
          </ul>
          <div className="ihk-intro-buy">
            <a className="ihk-btn-dark" href={appStoreUrl('intro')} data-product-id="infusekit" data-cta-location="homepage-infusekit:intro" rel="noopener">
              <span className="ihk-btn-icon"><DownloadIcon /></span>
              <span className="ihk-btn-text"><small>Download free on the</small><b>App Store</b></span>
            </a>
            <Link to="/edibles" className="ihk-text-link" data-cta-location="homepage-infusekit:intro-learn">See how it works <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <p className="ihk-micro">Free to download · No account needed · For adults 21+ where legal</p>
        </div>
      </section>

      {/* 2. Sell the subscription: the calculator and the Pro trial */}
      <section id="infusekit-pro" className="ihk-pro" aria-labelledby="ihk-pro-title">
        <div className="ihk-pro-glow" aria-hidden="true" />
        <div className="premium-wrap ihk-strip-head">
          <p className="ihk-eyebrow ihk-eyebrow-light">See inside InfuseKit</p>
          <p className="ihk-strip-title">From your jar to a batch you are proud of, all in one app.</p>
        </div>
        <div className="ihk-strip" role="list" aria-label="InfuseKit app screens">
          {screens.map(([slug, alt]) => (
            <figure key={slug} className="ihk-strip-card" role="listitem">
              <img src={`/images/infusekit/infusekit-${slug}.webp`} width={540} height={1174} loading="lazy" alt={alt} />
            </figure>
          ))}
        </div>
        <div className="premium-wrap ihk-pro-grid">
          <div className="ihk-pro-screens" aria-hidden="true">
            <img className="ihk-pro-screen ihk-pro-back" src="/images/infusekit/infusekit-04-pantry-recipes.webp" width={540} height={1174} loading="lazy" alt="" />
            <img className="ihk-pro-screen ihk-pro-front" src="/images/infusekit/infusekit-03-batch-estimates.webp" width={540} height={1174} loading="lazy" alt="" />
          </div>
          <div className="ihk-pro-copy">
            <p className="ihk-eyebrow ihk-eyebrow-light">InfuseKit Pro</p>
            <h2 id="ihk-pro-title">Know your batch<br /><em>before you bake.</em></h2>
            <p className="ihk-pro-lede">Stop guessing how strong it will be. Enter your label or flower numbers once and InfuseKit shows the estimated THC and CBD for the whole batch and every equal piece. Pro adds more custom recipes built from your pantry and room to save every batch you love.</p>
            <div className="ihk-offer">
              <div className="ihk-offer-head">
                <p className="ihk-offer-price"><b>$49.99</b><span>per year</span></p>
                <span className="ihk-offer-badge">7 days free</span>
              </div>
              <p className="ihk-offer-note">About $0.96 a week after your free trial. Prefer weekly? $5.99 per week, no trial.</p>
              <a className="ihk-btn-lime" href={appStoreUrl('pro-trial')} data-product-id="infusekit" data-cta-location="homepage-infusekit:pro-trial" rel="noopener">
                Start your free trial <ArrowRight size={18} aria-hidden="true" />
              </a>
              <ul className="ihk-trust">
                <li><Check size={15} aria-hidden="true" />No account or sign-in</li>
                <li><Check size={15} aria-hidden="true" />Recipes stay on your phone</li>
                <li><Star size={15} aria-hidden="true" className="ihk-star" />From the team behind 5-star MasterGrowbot AI</li>
              </ul>
            </div>
            <p className="ihk-fine">U.S. App Store prices. The 7-day free trial is for eligible new subscribers to the yearly plan. Subscriptions renew automatically unless canceled at least 24 hours before the period ends; manage them in your App Store settings. Estimates are based on your inputs, not lab testing, and are not medical advice.</p>
          </div>
        </div>
      </section>
    </>
  );
}
