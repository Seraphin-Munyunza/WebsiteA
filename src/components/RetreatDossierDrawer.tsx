import React, { useEffect, useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { RetreatSanctuary, AURELIA_IMAGES } from '../data/aureliaData';
import { EditorialImage } from './EditorialImage';

interface RetreatDossierDrawerProps {
  retreat: RetreatSanctuary | null;
  onClose: () => void;
  reservedRetreatIds: string[];
  onReserveRetreat: (retreatId: string, guestName: string, guestEmail: string, suitePreference: string) => void;
}

export const RetreatDossierDrawer: React.FC<RetreatDossierDrawerProps> = ({
  retreat,
  onClose,
  reservedRetreatIds,
  onReserveRetreat,
}) => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [suitePreference, setSuitePreference] = useState('Private Courtyard Suite');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
  }, [retreat?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && retreat) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [retreat, onClose]);

  if (!retreat) return null;

  const isReserved = reservedRetreatIds.includes(retreat.id);
  const remainingPlaces = Math.max(1, retreat.initialRemaining - (isReserved ? 1 : 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!guestName.trim()) {
      setError('Please enter your name for the sanctuary registry.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError('Please provide a valid email address for the private dossier.');
      return;
    }
    onReserveRetreat(retreat.id, guestName.trim(), guestEmail.trim(), suitePreference);
    setGuestName('');
    setGuestEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-plum/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="retreat-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-ivory border-l border-champagne-gold overflow-y-auto p-6 sm:p-10 flex flex-col gap-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-champagne-gold/40">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">
              {retreat.kicker}
            </span>
            <h2 id="retreat-drawer-title" className="font-headline text-display-lg-mobile sm:text-headline-lg text-deep-plum">
              {retreat.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close retreat dossier"
            className="inline-flex items-center justify-center w-10 h-10 border border-champagne-gold/50 text-deep-plum hover:bg-soft-blush transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="border border-champagne-gold/50 p-2 bg-light-surface-container-low">
          <EditorialImage
            src={AURELIA_IMAGES.retreat}
            alt={retreat.title}
            fallbackTitle={retreat.title}
            fallbackSubtitle={retreat.location}
            className="w-full aspect-video object-cover"
          />
        </div>

        {/* Key Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-champagne-gold/40 py-5">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">Availability</span>
            <p className="font-body text-body-md text-deep-plum tabular-nums">
              {remainingPlaces} of {retreat.totalPlaces} places remaining
            </p>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">Stewardship Fee</span>
            <p className="font-body text-body-md text-charcoal">{retreat.tuition}</p>
          </div>
          <div className="sm:col-span-2">
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">The Estate</span>
            <p className="font-body text-body-md text-charcoal">{retreat.estate}</p>
          </div>
          <div className="sm:col-span-2">
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">Residency Chairs</span>
            <p className="font-body text-body-md text-charcoal">{retreat.stewards}</p>
          </div>
        </div>

        {/* 5-Day Itinerary */}
        <div className="flex flex-col gap-4">
          <span className="font-label text-label-md uppercase text-muted-plum">Five-Day Architecture</span>
          <div className="border-t border-champagne-gold/50 divide-y divide-champagne-gold/30">
            {retreat.itinerary.map((item) => (
              <div key={item.day} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <span className="sm:col-span-4 font-label text-label-sm uppercase text-muted-plum pt-1">
                  {item.day}
                </span>
                <div className="sm:col-span-8">
                  <h3 className="font-headline text-headline-sm text-deep-plum">{item.title}</h3>
                  <p className="font-body text-body-sm text-charcoal mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reservation Form */}
        <div className="bg-soft-blush border border-champagne-gold/60 p-6 flex flex-col gap-4">
          {isReserved ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-deep-plum">
                <span className="inline-flex items-center justify-center w-7 h-7 border border-champagne-gold bg-ivory">
                  <Check className="w-4 h-4" />
                </span>
                <span className="font-label text-label-md uppercase">Provisional Place Held</span>
              </div>
              <p className="font-body text-body-md text-charcoal">
                Your place inquiry and private itinerary dossier for {retreat.title} ({retreat.dates}) have been registered with the Concierge desk.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div>
                <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">
                  Concierge Registry
                </span>
                <h3 className="font-headline text-headline-md text-deep-plum">
                  {retreat.id === 'val-dorcia' ? 'Reserve a Provisional Place' : 'Request the Kyoto Dossier'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="w-full bg-ivory border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                />
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Direct Email"
                  aria-label="Direct Email"
                  className="w-full bg-ivory border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                />
              </div>

              <div>
                <label className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                  Accommodation Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['Private Courtyard Suite', 'Garden Pavilion Wing'].map((suite) => (
                    <button
                      key={suite}
                      type="button"
                      onClick={() => setSuitePreference(suite)}
                      className={`px-3 py-2.5 border text-left font-body text-body-sm transition-colors ${
                        suitePreference === suite
                          ? 'bg-deep-plum text-ivory border-deep-plum'
                          : 'bg-ivory text-charcoal border-champagne-gold/50 hover:border-deep-plum'
                      }`}
                    >
                      {suite}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="font-body text-body-sm text-deep-plum bg-ivory border border-deep-plum/30 px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-deep-plum text-ivory px-6 py-3.5 rounded-sm font-label text-label-lg uppercase hover:bg-muted-plum transition-colors"
              >
                <span>{retreat.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-champagne-gold" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
