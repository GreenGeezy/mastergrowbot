import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { VPD_APP_PATH } from '@/components/landing/ctaLinks';
import { VPD_TRIAL_TERMS, VpdPhone, VpdQr, VpdStoreButton } from './VpdAppParts';

/** Homepage introduction to VPD Calculator AI. Sits after the MasterGrowbot AI download section. */
export default function VpdHomeSection() {
  return (
    <section id="vpd-app" className="vpa-home" aria-labelledby="vpa-home-title">
      <div className="premium-wrap vpa-home-grid">
        <div className="vpa-home-copy">
          <p className="vpa-eyebrow"><span className="vpa-new">New</span>VPD Calculator AI for iPhone</p>
          <h2 id="vpa-home-title">Is your room too dry?<br /><em>Get the exact fix.</em></h2>
          <p className="vpa-home-lede">Enter temperature and humidity. See your leaf VPD, the right zone for your stage, and the exact humidity to aim for. Then track every tent in one place.</p>
          <ul className="vpa-points">
            {['The exact humidity target, not just a number', 'Every tent side by side, with your week in zone', 'Readings stay on your iPhone, no account'].map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
          </ul>
          <div className="vpa-home-buy">
            <VpdStoreButton campaign="homepage-vpd-app" location="homepage-vpd-app" />
            <Link to={VPD_APP_PATH} className="vpa-more" data-cta-location="homepage-vpd-app:vpd-app-page">Try the live dial <ArrowRight aria-hidden="true" /></Link>
          </div>
          <p className="vpa-terms">{VPD_TRIAL_TERMS}</p>
        </div>
        <div className="vpa-trio">
          <VpdPhone screen="map" alt="VPD map in VPD Calculator AI, shaded by temperature and humidity" className="is-left" />
          <VpdPhone screen="night" alt="Lights-off view in VPD Calculator AI with dim green text on black" className="is-right" />
          <VpdPhone screen="dial" alt="VPD Calculator AI showing leaf VPD of 1.24 kPa in the flower zone" className="is-center" />
          <VpdQr size={116}>Scan to get it</VpdQr>
        </div>
      </div>
    </section>
  );
}
