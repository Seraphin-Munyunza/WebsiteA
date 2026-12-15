/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  AURELIA_IMAGES,
  MENTORSHIP_PILLARS,
  RETREAT_SANCTUARIES,
  RetreatSanctuary,
} from './data/aureliaData';
import { EditorialImage } from './components/EditorialImage';
import {
  ApplicationModal,
  ApplicationMode,
  SubmittedDossier,
} from './components/ApplicationModal';
import { RetreatDossierDrawer } from './components/RetreatDossierDrawer';
import { CommunityDrawer, CommunityTab } from './components/CommunityDrawer';
import { Preloader } from './components/Preloader';
import { RevealSection } from './components/RevealSection';

const STORAGE_KEYS = {
  dossiers: 'aurelia_submitted_dossiers_v1',
  retreats: 'aurelia_reserved_retreats_v1',
  salons: 'aurelia_salon_rsvps_v1',
};

export function App() {
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [applicationMode, setApplicationMode] = useState<ApplicationMode>('apply');
  const [applicationTrack, setApplicationTrack] = useState<string | undefined>(undefined);

  const [activeRetreat, setActiveRetreat] = useState<RetreatSanctuary | null>(null);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [communityTab, setCommunityTab] = useState<CommunityTab>('salons');

  const [expandedPillarId, setExpandedPillarId] = useState<string | null>(null);
  const [conciergeNotice, setConciergeNotice] = useState<string | null>(null);

  const navSentinelRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const [isNavSticky, setIsNavSticky] = useState(false);
  const [isNavInView, setIsNavInView] = useState(false);
  const [isOverFooter, setIsOverFooter] = useState(false);
  const [navHeight, setNavHeight] = useState(40);
  const [activeSection, setActiveSection] = useState<string>('about');

  const [savedDossiers, setSavedDossiers] = useState<SubmittedDossier[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.dossiers);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [reservedRetreatIds, setReservedRetreatIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.retreats);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [rsvpedSalonIds, setRsvpedSalonIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.salons);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.dossiers, JSON.stringify(savedDossiers));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedDossiers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.retreats, JSON.stringify(reservedRetreatIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservedRetreatIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.salons, JSON.stringify(rsvpedSalonIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [rsvpedSalonIds]);

  const openApplication = (mode: ApplicationMode = 'apply', track?: string) => {
    setApplicationMode(mode);
    setApplicationTrack(track);
    setApplicationModalOpen(true);
  };

  const openCommunity = (tab: CommunityTab) => {
    setCommunityTab(tab);
    setCommunityOpen(true);
  };

  const handleSubmitDossier = (dossier: SubmittedDossier) => {
    setSavedDossiers((prev) => [dossier, ...prev]);
  };

  const handleReserveRetreat = (retreatId: string) => {
    setReservedRetreatIds((prev) => (prev.includes(retreatId) ? prev : [...prev, retreatId]));
  };

  const handleToggleSalonRsvp = (salonId: string) => {
    setRsvpedSalonIds((prev) =>
      prev.includes(salonId) ? prev.filter((id) => id !== salonId) : [...prev, salonId]
    );
  };

  const handleCopyConciergeEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('concierge@aureliahouse.com').catch(() => {});
    }
    setConciergeNotice('Concierge address copied');
    window.setTimeout(() => setConciergeNotice(null), 2600);
  };

  useEffect(() => {
    const sentinel = navSentinelRef.current;
    if (!sentinel) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsNavInView(true);
          }
        }
      },
      { threshold: 0.1 }
    );
    navObserver.observe(sentinel);

    const handleScroll = () => {
      if (navRef.current && !isNavSticky) {
        setNavHeight(navRef.current.offsetHeight || 40);
      }
      const rect = sentinel.getBoundingClientRect();
      setIsNavSticky(rect.top <= 0);

      if (footerRef.current) {
        const footerRect = footerRef.current.getBoundingClientRect();
        setIsOverFooter(footerRect.top <= 44);
      }

      const sectionIds = ['about', 'mentorship', 'retreats', 'community'];
      for (const id of [...sectionIds].reverse()) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      navObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isNavSticky]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-body">
      <Preloader />

      {/* HERO SECTION — Asymmetric Split following Wireframe */}
      <header className="w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-gutter-xl pb-gutter-2xl">
        {/* Outer Architectural Frame with Full-Bleed Background Image */}
        <div className="relative border border-champagne-gold/60 bg-soft-blush overflow-hidden min-h-[500px] lg:min-h-[580px] flex flex-col justify-between">
          {/* Full-Box Background Image */}
          <EditorialImage
            src={AURELIA_IMAGES.hero}
            alt="Two women executives in minimalist tailored ivory and camel blazers conversing in natural morning light"
            fallbackTitle="Aurelia Private Sanctuary"
            fallbackSubtitle="Mayfair · SoHo · Paris · Zurich"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Foreground Content Layered On Top */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Brand Mark, Headline On Top, Social Links */}
            <div className="lg:col-span-7 flex flex-col justify-between p-gutter-xl lg:p-gutter-2xl">
              {/* Top-Left: Minimalist Logo Mark + Brand Descriptor */}
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <a
                    href="#about"
                    aria-label="Aurelia Home"
                    className="inline-flex items-center justify-center w-12 h-9 border border-champagne-gold/80 bg-ivory/80 text-deep-plum shrink-0 transition-colors duration-state-change hover:border-deep-plum"
                  >
                    <svg
                      className="w-6 h-5"
                      viewBox="0 0 32 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.1"
                      aria-hidden="true"
                    >
                      <path d="M4 20L16 4L28 20" />
                      <path d="M9 15H23" stroke="#C9A96E" />
                      <circle cx="16" cy="4" r="1.2" fill="#C9A96E" stroke="none" />
                    </svg>
                  </a>
                  <div className="flex flex-col">
                    <span className="hidden md:block font-label text-label-lg uppercase text-deep-plum">Aurelia</span>
                    <span className="hidden md:block font-body text-body-sm text-muted-plum">Empowering Women</span>
                    <span className="hidden md:block font-body text-body-sm text-muted-plum">Founders &amp; Executives</span>
                  </div>
                </div>

                {/* Mobile Top-Right Apply CTA */}
                <div className="lg:hidden">
                  <button
                    type="button"
                    onClick={() => openApplication('apply')}
                    className="inline-flex items-center justify-center bg-deep-plum text-ivory px-gutter-lg py-gutter-sm rounded-sm uppercase transition-colors duration-state-change ease-state-change hover:bg-muted-plum focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-lg">Apply</span>
                  </button>
                </div>
              </div>

              {/* Middle/Lower-Left: Large Editorial Headline On Top of Background Image */}
              <div className="my-gutter-2xl lg:my-gutter-xl">
                <div className="py-gutter-lg max-w-xl">
                  <h1 className="font-headline text-display-lg-mobile lg:text-display-lg uppercase text-deep-plum text-balance">
                    Leading With Quiet
                    <br />
                    Authority &amp; Grace
                  </h1>
                </div>
              </div>

              {/* Bottom-Left: Thin-line Social & Journal Links */}
              <div className="flex items-center gap-gutter-lg pt-gutter-md">
                <button
                  type="button"
                  onClick={() => openCommunity('salons')}
                  aria-label="Aurelia Salons and Dispatches"
                  className="text-deep-plum hover:text-muted-plum transition-colors duration-state-change"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => openCommunity('charter')}
                  aria-label="Aurelia Executive Charter"
                  className="text-deep-plum hover:text-muted-plum transition-colors duration-state-change"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M8 11v5M8 8v.5M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => openCommunity('journal')}
                  aria-label="Aurelia Journal"
                  className="text-deep-plum hover:text-muted-plum transition-colors duration-state-change"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <path d="M4 5h16v14H4z" />
                    <path d="M8 9h8M8 13h8M8 17h4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Desktop Right Area: Top-Right Primary CTA floating over open portrait space */}
            <div className="hidden lg:flex lg:col-span-5 items-start justify-end p-gutter-lg">
              <button
                type="button"
                onClick={() => openApplication('apply')}
                className="inline-flex items-center justify-center bg-deep-plum text-ivory px-gutter-xl py-gutter-sm rounded-sm uppercase transition-colors duration-state-change ease-state-change hover:bg-muted-plum focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Apply</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Sentinel + Centered Transparent Navigation Bar */}
        <div ref={navSentinelRef} className="w-full">
          {isNavSticky && <div style={{ height: navHeight }} aria-hidden="true" />}
        </div>
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className={`${
            isNavSticky
              ? 'fixed top-0 left-0 right-0 z-40 py-3.5 px-gutter-lg bg-transparent'
              : 'relative pt-gutter-md bg-transparent'
          } flex flex-wrap justify-center items-center gap-6 sm:gap-8 transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${
            isNavInView || isNavSticky ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {[
            { id: 'about', label: 'About' },
            { id: 'mentorship', label: 'Mentorship' },
            { id: 'retreats', label: 'Retreats' },
            { id: 'community', label: 'Community' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${
                isOverFooter ? 'text-ivory' : 'text-deep-plum'
              } border-b ${
                isNavSticky && activeSection === item.id
                  ? 'border-champagne-gold'
                  : 'border-transparent hover:border-champagne-gold'
              } pb-gutter-xs transition-colors duration-state-change whitespace-nowrap shrink-0`}
            >
              <span className="font-label text-[10px] leading-4 tracking-[0.2em] font-medium uppercase">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        {/* SECTION 1: Editorial Philosophy (#about) — Ivory */}
        <RevealSection
          id="about"
          className="w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex items-center gap-gutter-md">
              <span className="w-8 h-px bg-champagne-gold inline-block" aria-hidden="true" />
              <span className="font-label text-label-md uppercase text-muted-plum">
                Our Philosophy
              </span>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-plum text-balance">
                Leadership is no longer about performing certainty. It is about cultivating the
                clarity, counsel, and stillness to build what endures.
              </h2>
              <p className="font-body text-body-lg text-charcoal max-w-prose text-pretty">
                Founded for women who steward companies, capital, and cultural institutions, Aurelia
                replaces noisy networking with unhurried depth. Through private mentorship,
                restorative sanctuaries, and off-the-record salons, we hold space for the decisions
                that define a life&apos;s work.
              </p>
            </div>
          </div>
        </RevealSection>

        {/* SECTION 2: Executive Mentorship (#mentorship) — Soft Blush */}
        <RevealSection id="mentorship" className="w-full bg-soft-blush py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
              {/* Portrait Photography */}
              <div className="lg:col-span-5">
                <div className="border border-champagne-gold/50 p-gutter-sm bg-ivory">
                  <EditorialImage
                    src={AURELIA_IMAGES.mentorship}
                    alt="Woman founder in a deep plum silk blouse seated at an oak table in natural light"
                    fallbackTitle="Executive Mentorship"
                    fallbackSubtitle="Six-Month Private Residencies"
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
              </div>

              {/* Editorial Copy & Three Hairline-Divided Pillars */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <span className="w-8 h-px bg-champagne-gold inline-block" aria-hidden="true" />
                    <span className="font-label text-label-md uppercase text-muted-plum">
                      01 — Executive Mentorship
                    </span>
                  </div>
                  <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-deep-plum text-balance">
                    Confidential Counsel for Pivotal Chapters
                  </h2>
                  <p className="font-body text-body-lg text-charcoal max-w-prose text-pretty">
                    Six-month private residencies pairing you with a seasoned founder, board chair,
                    or capital partner who has navigated the exact inflection point before you.
                  </p>
                </div>

                {/* Hairline List (Interactive curriculum reveal) */}
                <div className="border-t border-champagne-gold/60 divide-y divide-champagne-gold/40">
                  {MENTORSHIP_PILLARS.map((pillar) => {
                    const isExpanded = expandedPillarId === pillar.id;
                    return (
                      <div key={pillar.id} className="py-gutter-lg">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPillarId(isExpanded ? null : pillar.id)
                          }
                          aria-expanded={isExpanded}
                          className="w-full text-left grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-baseline group focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne-gold"
                        >
                          <h3 className="sm:col-span-5 font-headline text-headline-sm text-deep-plum group-hover:text-muted-plum transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="sm:col-span-7 font-body text-body-md text-charcoal sm:text-right">
                            {pillar.summary}
                          </p>
                        </button>
                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-champagne-gold/30 flex flex-col gap-3">
                            <span className="font-label text-label-sm uppercase text-muted-plum">
                              {pillar.cadence}
                            </span>
                            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-charcoal">
                              {pillar.focusAreas.map((area) => (
                                <li key={area}>· {area}</li>
                              ))}
                            </ul>
                            <p className="font-body text-body-sm text-muted-plum italic">
                              {pillar.stewardNote}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      openApplication('apply', 'Executive Mentorship Residency')
                    }
                    className="inline-flex items-center justify-center bg-deep-plum text-ivory px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors duration-state-change ease-state-change hover:bg-muted-plum focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-lg">Apply for Mentorship</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* SECTION 3: Leadership Retreats (#retreats) — Ivory */}
        <RevealSection id="retreats" className="w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg">
          <div className="flex flex-col gap-gutter-2xl">
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="w-8 h-px bg-champagne-gold inline-block" aria-hidden="true" />
                  <span className="font-label text-label-md uppercase text-muted-plum">
                    02 — Leadership Retreats
                  </span>
                </div>
                <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-deep-plum text-balance">
                  Unhurried Gatherings in Remarkable Places
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="font-body text-body-md text-charcoal text-pretty">
                  Twice a year, twelve women step away from the calendar for five days of strategic
                  reflection, somatic restoration, and fireside dialogue.
                </p>
              </div>
            </div>

            {/* Wide Architectural Villa Frame */}
            <div className="border border-champagne-gold/50 p-gutter-sm bg-light-surface-container-low">
              <EditorialImage
                src={AURELIA_IMAGES.retreat}
                alt="Sunlit Mediterranean limestone villa courtyard with olive trees and ivory linen seating"
                fallbackTitle="Aurelia Sanctuaries"
                fallbackSubtitle="Val d'Orcia · Kyoto"
                className="w-full aspect-video object-cover"
              />
            </div>

            {/* Upcoming Sanctuaries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
              {RETREAT_SANCTUARIES.map((sanctuary) => {
                const isReserved = reservedRetreatIds.includes(sanctuary.id);
                return (
                  <article
                    key={sanctuary.id}
                    className={`${
                      sanctuary.variant === 'blush'
                        ? 'bg-soft-blush'
                        : 'bg-light-surface-container-low'
                    } border border-champagne-gold/50 p-gutter-xl flex flex-col justify-between gap-gutter-lg`}
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <header className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm uppercase text-muted-plum">
                          {sanctuary.kicker}
                        </span>
                        <h3 className="font-headline text-headline-md text-deep-plum">
                          {sanctuary.title}
                        </h3>
                      </header>
                      <p className="font-body text-body-md text-charcoal">{sanctuary.summary}</p>
                    </div>
                    <footer className="pt-gutter-md border-t border-champagne-gold/40 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveRetreat(sanctuary)}
                        className="group inline-flex items-center gap-gutter-md text-deep-plum uppercase hover:text-muted-plum transition-colors duration-state-change whitespace-nowrap shrink-0"
                      >
                        <span className="font-label text-label-lg">
                          {isReserved ? 'Place Held · View Dossier' : sanctuary.ctaLabel}
                        </span>
                        <svg
                          className="w-5 h-3 text-champagne-gold transition-transform duration-state-change group-hover:translate-x-1"
                          viewBox="0 0 24 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          aria-hidden="true"
                        >
                          <path d="M0 6h22M17 1l5 5-5 5" />
                        </svg>
                      </button>
                      <span className="font-body text-body-sm text-muted-plum tabular-nums">
                        {Math.max(
                          1,
                          sanctuary.initialRemaining - (isReserved ? 1 : 0)
                        )}{' '}
                        of {sanctuary.totalPlaces} open
                      </span>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </RevealSection>

        {/* SECTION 4: Private Community (#community) — Soft Blush */}
        <RevealSection id="community" className="w-full bg-soft-blush py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
              {/* Left Column: Narrative & Rhythms */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <span className="w-8 h-px bg-champagne-gold inline-block" aria-hidden="true" />
                    <span className="font-label text-label-md uppercase text-muted-plum">
                      03 — Private Community
                    </span>
                  </div>
                  <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-deep-plum text-balance">
                    A Circle Built on Trust, Not Volume
                  </h2>
                  <p className="font-body text-body-lg text-charcoal max-w-prose text-pretty">
                    Membership is by nomination or personal application, ensuring every room holds
                    women who speak with candor, discretion, and generosity.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => openCommunity('salons')}
                    className="text-left border-t border-champagne-gold pt-gutter-md flex flex-col gap-gutter-xs hover:opacity-85 transition-opacity"
                  >
                    <h3 className="font-headline text-headline-sm text-deep-plum">Evening Salons</h3>
                    <p className="font-body text-body-sm text-charcoal">
                      Monthly candlelit dinners in London, New York, Paris, and Zurich.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => openCommunity('charter')}
                    className="text-left border-t border-champagne-gold pt-gutter-md flex flex-col gap-gutter-xs hover:opacity-85 transition-opacity"
                  >
                    <h3 className="font-headline text-headline-sm text-deep-plum">
                      Advisory Tables
                    </h3>
                    <p className="font-body text-body-sm text-charcoal text-balance">
                      Curated peer groups of eight leaders meeting quarterly under Chatham House Rule.
                    </p>
                  </button>
                </div>

                <div className="pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => openCommunity('salons')}
                    className="group inline-flex items-center gap-gutter-md text-deep-plum border-b border-champagne-gold pb-gutter-xs uppercase transition-colors duration-state-change ease-state-change hover:text-muted-plum hover:border-deep-plum whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-lg">Explore Membership Criteria</span>
                    <svg
                      className="w-5 h-3 text-champagne-gold transition-transform duration-state-change group-hover:translate-x-1"
                      viewBox="0 0 24 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      aria-hidden="true"
                    >
                      <path d="M0 6h22M17 1l5 5-5 5" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right Column: Salon Photography */}
              <div className="lg:col-span-6">
                <div className="border border-champagne-gold/50 p-gutter-sm bg-ivory">
                  <EditorialImage
                    src={AURELIA_IMAGES.salon}
                    alt="Intimate evening salon of women leaders conversing around a candlelit limestone table"
                    fallbackTitle="Evening Salons"
                    fallbackSubtitle="Chatham House Rule"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* SECTION 5: Closing Invitation (#invitation) — Ivory */}
        <RevealSection
          id="invitation"
          className="w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-lg"
        >
          <div className="border border-champagne-gold/60 bg-light-surface-container-low p-gutter-2xl lg:py-section text-center flex flex-col items-center gap-gutter-lg">
            <span className="font-label text-label-md uppercase text-muted-plum">
              Autumn Cohort — Now Open
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-deep-plum max-w-2xl text-balance">
              Step Into a Quieter, Deeper Kind of Power
            </h2>
            <p className="font-body text-body-lg text-charcoal max-w-xl text-pretty">
              Applications for our Autumn Mentorship Residency and Private Community are reviewed
              personally by our founding council.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-lg pt-gutter-sm">
              <button
                type="button"
                onClick={() => openApplication('apply')}
                className="inline-flex items-center justify-center bg-deep-plum text-ivory px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors duration-state-change ease-state-change hover:bg-muted-plum focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Request an Invitation</span>
              </button>
              <button
                type="button"
                onClick={() => openApplication('nominate')}
                className="inline-flex items-center justify-center bg-transparent text-deep-plum border border-champagne-gold px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors duration-state-change ease-state-change hover:bg-soft-blush focus-visible:outline focus-visible:outline-1 focus-visible:outline-deep-plum focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Nominate a Leader</span>
              </button>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* FOOTER — Deep Plum Anchor */}
      <footer ref={footerRef} className="w-full bg-deep-plum text-ivory border-t border-champagne-gold/50">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-2xl pb-gutter-2xl border-b border-champagne-gold/30">
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-headline text-headline-md text-ivory tracking-wide">
                Aurelia
              </span>
              <p className="font-body text-body-sm text-ivory/80 max-w-sm">
                A private sanctuary for women founders and executives. Mentorship, leadership
                retreats, and intimate salons across London, New York, Paris, and Zurich.
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-champagne-gold mb-gutter-xs">
                Offerings
              </span>
              <a
                href="#mentorship"
                className="font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Mentorship
              </a>
              <a
                href="#retreats"
                className="font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Retreats
              </a>
              <button
                type="button"
                onClick={() => openCommunity('salons')}
                className="text-left font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Private Salons
              </button>
            </div>

            <div className="md:col-span-2 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-champagne-gold mb-gutter-xs">
                House
              </span>
              <a
                href="#about"
                className="font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Philosophy
              </a>
              <button
                type="button"
                onClick={() => openApplication('apply')}
                className="text-left font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Fellowship
              </button>
              <button
                type="button"
                onClick={() => openApplication('nominate')}
                className="text-left font-body text-body-sm text-ivory/85 hover:text-ivory transition-colors"
              >
                Nominations
              </button>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-champagne-gold mb-gutter-xs">
                Concierge
              </span>
              <button
                type="button"
                onClick={handleCopyConciergeEmail}
                className="text-left font-body text-body-sm text-ivory/85 hover:text-champagne-gold transition-colors"
              >
                concierge@aureliahouse.com
              </button>
              <span className="font-body text-body-sm text-ivory/70">
                By Appointment — Mayfair &amp; SoHo
              </span>
              {conciergeNotice && (
                <span className="font-label text-label-sm uppercase text-champagne-gold">
                  {conciergeNotice}
                </span>
              )}
            </div>
          </div>

          <div className="pt-gutter-xl flex flex-col sm:flex-row justify-between items-center gap-gutter-md">
            <span className="font-body text-body-sm text-ivory/70">
              © 2026 Aurelia House. All rights reserved.
            </span>
            <div className="flex items-center gap-gutter-lg">
              <button
                type="button"
                onClick={() => openCommunity('charter')}
                className="font-body text-body-sm text-ivory/70 hover:text-ivory transition-colors"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => openCommunity('charter')}
                className="font-body text-body-sm text-ivory/70 hover:text-ivory transition-colors"
              >
                Confidentiality Charter
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <ApplicationModal
        isOpen={applicationModalOpen}
        initialMode={applicationMode}
        initialTrack={applicationTrack}
        onClose={() => setApplicationModalOpen(false)}
        savedDossiers={savedDossiers}
        onSubmitDossier={handleSubmitDossier}
      />

      <RetreatDossierDrawer
        retreat={activeRetreat}
        onClose={() => setActiveRetreat(null)}
        reservedRetreatIds={reservedRetreatIds}
        onReserveRetreat={(retreatId) => handleReserveRetreat(retreatId)}
      />

      <CommunityDrawer
        isOpen={communityOpen}
        initialTab={communityTab}
        onClose={() => setCommunityOpen(false)}
        rsvpedSalonIds={rsvpedSalonIds}
        onToggleSalonRsvp={handleToggleSalonRsvp}
        onOpenApply={() => openApplication('apply')}
      />
    </div>
  );
}

export default App;
