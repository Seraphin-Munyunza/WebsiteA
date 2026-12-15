import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';
import {
  EVENING_SALONS,
  JOURNAL_DISPATCHES,
  MEMBERSHIP_CRITERIA,
  SalonEvent,
} from '../data/aureliaData';

export type CommunityTab = 'salons' | 'journal' | 'charter';

interface CommunityDrawerProps {
  isOpen: boolean;
  initialTab: CommunityTab;
  onClose: () => void;
  rsvpedSalonIds: string[];
  onToggleSalonRsvp: (salonId: string) => void;
  onOpenApply: () => void;
}

export const CommunityDrawer: React.FC<CommunityDrawerProps> = ({
  isOpen,
  initialTab,
  onClose,
  rsvpedSalonIds,
  onToggleSalonRsvp,
  onOpenApply,
}) => {
  const [activeTab, setActiveTab] = useState<CommunityTab>(initialTab);
  const [cityFilter, setCityFilter] = useState<'All' | SalonEvent['city']>('All');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(JOURNAL_DISPATCHES[0].id);

  useEffect(() => {
    if (isOpen) setActiveTab(initialTab);
  }, [isOpen, initialTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredSalons =
    cityFilter === 'All'
      ? EVENING_SALONS
      : EVENING_SALONS.filter((s) => s.city === cityFilter);

  const activeArticle =
    JOURNAL_DISPATCHES.find((a) => a.id === selectedArticleId) || JOURNAL_DISPATCHES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-plum/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-ivory border-l border-champagne-gold overflow-y-auto p-6 sm:p-10 flex flex-col gap-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-champagne-gold/40">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">
              Aurelia House · Private Circle
            </span>
            <h2 id="community-drawer-title" className="font-headline text-display-lg-mobile sm:text-headline-lg text-deep-plum">
              {activeTab === 'salons' && 'Membership & Evening Salons'}
              {activeTab === 'journal' && 'The Aurelia Journal'}
              {activeTab === 'charter' && 'Confidentiality & Privacy Charter'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close private circle drawer"
            className="inline-flex items-center justify-center w-10 h-10 border border-champagne-gold/50 text-deep-plum hover:bg-soft-blush transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-6 border-b border-champagne-gold/30">
          <button
            type="button"
            onClick={() => setActiveTab('salons')}
            className={`pb-3 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-b transition-colors ${
              activeTab === 'salons'
                ? 'border-deep-plum text-deep-plum'
                : 'border-transparent text-muted-charcoal hover:text-deep-plum'
            }`}
          >
            Criteria &amp; Salons
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('journal')}
            className={`pb-3 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-b transition-colors ${
              activeTab === 'journal'
                ? 'border-deep-plum text-deep-plum'
                : 'border-transparent text-muted-charcoal hover:text-deep-plum'
            }`}
          >
            Dispatches
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('charter')}
            className={`pb-3 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-b transition-colors ${
              activeTab === 'charter'
                ? 'border-deep-plum text-deep-plum'
                : 'border-transparent text-muted-charcoal hover:text-deep-plum'
            }`}
          >
            Charter
          </button>
        </div>

        {activeTab === 'salons' && (
          <div className="flex flex-col gap-8">
            {/* Membership Criteria */}
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-muted-plum">
                Admissions Criteria
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MEMBERSHIP_CRITERIA.map((item) => (
                  <div
                    key={item.title}
                    className="bg-light-surface-container-low border border-champagne-gold/40 p-5 flex flex-col gap-1.5"
                  >
                    <h3 className="font-headline text-headline-sm text-deep-plum">{item.title}</h3>
                    <p className="font-body text-body-sm text-charcoal">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Evening Salons Schedule */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-label text-label-md uppercase text-muted-plum">
                  Upcoming Candlelit Salons
                </span>
                <div className="flex items-center gap-1.5">
                  {(['All', 'London', 'New York', 'Paris', 'Zurich'] as const).map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setCityFilter(city)}
                      className={`px-2.5 py-1 text-body-sm border transition-colors whitespace-nowrap ${
                        cityFilter === city
                          ? 'bg-deep-plum text-ivory border-deep-plum'
                          : 'bg-light-surface-container-low text-charcoal border-champagne-gold/40 hover:border-champagne-gold'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {filteredSalons.map((salon) => {
                  const isRsvped = rsvpedSalonIds.includes(salon.id);
                  const seatsLeft = Math.max(0, salon.seatsRemaining - (isRsvped ? 1 : 0));
                  return (
                    <div
                      key={salon.id}
                      className="bg-soft-blush border border-champagne-gold/50 p-5 flex flex-col gap-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-label-sm uppercase text-muted-plum">
                          {salon.city} · {salon.date}
                        </span>
                        <span className="font-body text-body-sm text-deep-plum tabular-nums">
                          {seatsLeft} seats remaining
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-md text-deep-plum">{salon.title}</h3>
                      <p className="font-body text-body-sm text-charcoal">{salon.topic}</p>
                      <div className="pt-3 border-t border-champagne-gold/40 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-body text-body-sm text-muted-plum">{salon.venue}</span>
                        <button
                          type="button"
                          onClick={() => onToggleSalonRsvp(salon.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm font-label text-label-sm uppercase transition-colors whitespace-nowrap ${
                            isRsvped
                              ? 'bg-ivory text-deep-plum border border-deep-plum'
                              : 'bg-deep-plum text-ivory hover:bg-muted-plum'
                          }`}
                        >
                          {isRsvped && <Check className="w-3.5 h-3.5" />}
                          <span>{isRsvped ? 'Seat Requested' : 'Request Seat'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-champagne-gold/40 flex items-center justify-between gap-4">
              <span className="font-body text-body-sm text-charcoal">
                Seeking entry into the Autumn Cohort?
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenApply();
                }}
                className="bg-deep-plum text-ivory px-6 py-3 rounded-sm font-label text-label-md uppercase hover:bg-muted-plum transition-colors whitespace-nowrap"
              >
                Request Invitation
              </button>
            </div>
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {JOURNAL_DISPATCHES.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedArticleId(article.id)}
                  className={`text-left p-4 border transition-colors ${
                    activeArticle.id === article.id
                      ? 'bg-soft-blush border-deep-plum'
                      : 'bg-light-surface-container-low border-champagne-gold/40 hover:border-champagne-gold'
                  }`}
                >
                  <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">
                    {article.issue}
                  </span>
                  <span className="font-headline text-headline-sm text-deep-plum block">
                    {article.title}
                  </span>
                </button>
              ))}
            </div>

            <article className="bg-light-surface-container-low border border-champagne-gold/50 p-6 sm:p-8 flex flex-col gap-5">
              <header className="border-b border-champagne-gold/40 pb-4 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-muted-plum">
                  {activeArticle.issue} · {activeArticle.readTime}
                </span>
                <h3 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-deep-plum">
                  {activeArticle.title}
                </h3>
                <span className="font-body text-body-sm text-muted-plum">
                  By {activeArticle.author}
                </span>
              </header>
              <div className="flex flex-col gap-4">
                {activeArticle.body.map((paragraph, index) => (
                  <p key={index} className="font-body text-body-md text-charcoal leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </div>
        )}

        {activeTab === 'charter' && (
          <div className="flex flex-col gap-6">
            <div className="bg-light-surface-container-low border border-champagne-gold/50 p-6 sm:p-8 flex flex-col gap-5">
              <span className="font-label text-label-sm uppercase text-muted-plum">
                House Covenant · Est. Mayfair &amp; SoHo
              </span>
              <h3 className="font-headline text-headline-md text-deep-plum">
                The Aurelia Confidentiality &amp; Discretion Charter
              </h3>
              <div className="border-t border-champagne-gold/40 divide-y divide-champagne-gold/30">
                <div className="py-4">
                  <h4 className="font-headline text-headline-sm text-deep-plum">01. Chatham House Rule</h4>
                  <p className="font-body text-body-md text-charcoal mt-1">
                    Members are free to reflect on insights shared within any salon, retreat, or advisory table, yet neither the identity nor institutional affiliation of any speaker may ever be disclosed.
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-headline text-headline-sm text-deep-plum">02. Device-Free Sanctuaries</h4>
                  <p className="font-body text-body-md text-charcoal mt-1">
                    No photography, audio recording, or transcription tools are permitted inside salons or mentorship residencies. Presence is protected by design.
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-headline text-headline-sm text-deep-plum">03. Member Data Sovereignty</h4>
                  <p className="font-body text-body-md text-charcoal mt-1">
                    Application dossiers and mentorship correspondence are never shared with third-party sponsors, recruiters, or external directories.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
