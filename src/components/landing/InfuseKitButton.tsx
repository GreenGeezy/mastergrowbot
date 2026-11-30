import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Variant = 'nav' | 'hero';

interface InfuseKitButtonProps {
  variant?: Variant;
  ctaLocation: string;
  showSubtext?: boolean;
  className?: string;
  onClick?: () => void;
}

/**
 * Logo-style button that promotes the InfuseKit edibles app (styled like the
 * "MasterGrowbot AI" wordmark: icon + "Infuse" + lime "Kit") and links to /edibles.
 */
export default function InfuseKitButton({ variant = 'nav', ctaLocation, showSubtext = false, className = '', onClick }: InfuseKitButtonProps) {
  const isNav = variant === 'nav';
  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <Link
        to="/edibles"
        data-cta-location={ctaLocation}
        onClick={onClick}
        aria-label="InfuseKit, the new edibles app"
        className={`group relative inline-flex items-center rounded-full border border-[#c8f31d]/45 bg-gradient-to-r from-[#2a0b33] via-[#3a1145] to-[#4a1d57] font-sans text-white shadow-[0_0_26px_rgba(200,243,29,0.22)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c8f31d] hover:shadow-[0_0_34px_rgba(200,243,29,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f31d] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${isNav ? 'h-10 gap-2 py-1 pl-1 pr-3.5 max-[359px]:pr-1 sm:h-11 sm:pr-4' : 'h-14 gap-3 py-1.5 pl-1.5 pr-6'}`}
      >
        <img
          src="/images/infusekit/infusekit-icon.webp"
          alt=""
          aria-hidden="true"
          width={isNav ? 32 : 44}
          height={isNav ? 32 : 44}
          className={`${isNav ? 'h-8 w-8 rounded-[10px] sm:h-9 sm:w-9' : 'h-11 w-11 rounded-xl'} shadow-[0_0_14px_rgba(200,243,29,0.35)]`}
        />
        <span className={`font-bold tracking-[-0.01em] ${isNav ? 'text-sm max-[359px]:sr-only sm:text-[15px]' : 'text-lg'}`}>
          Infuse<span className="text-[#c8f31d]">Kit</span>
        </span>
        {!isNav && <ArrowRight className="h-5 w-5 text-[#c8f31d] transition group-hover:translate-x-0.5" aria-hidden="true" />}
        <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8f31d] opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c8f31d]" />
        </span>
      </Link>
      {showSubtext && (
        <p className="mt-2 text-center text-xs font-medium text-white/65">New from MasterGrowbot: the edibles app for growers. Free on iPhone.</p>
      )}
    </div>
  );
}
