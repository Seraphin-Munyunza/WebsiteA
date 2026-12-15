import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

export type ApplicationMode = 'apply' | 'nominate';

export interface SubmittedDossier {
  id: string;
  mode: ApplicationMode;
  track: string;
  chapter: string;
  fullName: string;
  email: string;
  roleAndOrg: string;
  notes: string;
  nomineeName?: string;
  nomineeRole?: string;
  submittedAt: string;
}

interface ApplicationModalProps {
  isOpen: boolean;
  initialMode: ApplicationMode;
  initialTrack?: string;
  onClose: () => void;
  savedDossiers: SubmittedDossier[];
  onSubmitDossier: (dossier: SubmittedDossier) => void;
}

const TRACK_OPTIONS = [
  'Executive Mentorship Residency',
  'Private Community Fellowship',
  'Combined Council & Retreats',
];

const CHAPTER_OPTIONS = ['London', 'New York', 'Paris', 'Zurich'];

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  initialMode,
  initialTrack,
  onClose,
  savedDossiers,
  onSubmitDossier,
}) => {
  const [mode, setMode] = useState<ApplicationMode>(initialMode);
  const [track, setTrack] = useState<string>(initialTrack || TRACK_OPTIONS[0]);
  const [chapter, setChapter] = useState<string>('London');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [roleAndOrg, setRoleAndOrg] = useState('');
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeRole, setNomineeRole] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedDossier, setConfirmedDossier] = useState<SubmittedDossier | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      if (initialTrack) setTrack(initialTrack);
      setError(null);
      setConfirmedDossier(null);
    }
  }, [isOpen, initialMode, initialTrack]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid executive or personal email address.');
      return;
    }
    if (!roleAndOrg.trim()) {
      setError('Please indicate your current role and organization.');
      return;
    }
    if (mode === 'nominate' && (!nomineeName.trim() || !nomineeRole.trim())) {
      setError('Please provide the nominee’s full name and current stewardship role.');
      return;
    }
    if (notes.trim().length < 20) {
      setError(
        mode === 'apply'
          ? 'Please share a brief note on your current leadership chapter (at least 20 characters).'
          : 'Please share why this leader would enrich the Aurelia circle (at least 20 characters).'
      );
      return;
    }

    const dossier: SubmittedDossier = {
      id: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      mode,
      track: mode === 'apply' ? track : 'Peer Nomination',
      chapter,
      fullName: fullName.trim(),
      email: email.trim(),
      roleAndOrg: roleAndOrg.trim(),
      nomineeName: mode === 'nominate' ? nomineeName.trim() : undefined,
      nomineeRole: mode === 'nominate' ? nomineeRole.trim() : undefined,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onSubmitDossier(dossier);
    setConfirmedDossier(dossier);
    setFullName('');
    setEmail('');
    setRoleAndOrg('');
    setNomineeName('');
    setNomineeRole('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-plum/60 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="aurelia-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-ivory border border-champagne-gold p-6 sm:p-10 my-auto shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-champagne-gold/40">
          <div>
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-1">
              Founding Council Review · Autumn Cohort
            </span>
            <h2 id="aurelia-modal-title" className="font-headline text-headline-lg-mobile sm:text-headline-lg text-deep-plum">
              {mode === 'apply' ? 'Request an Invitation' : 'Nominate a Leader'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close invitation dialog"
            className="inline-flex items-center justify-center w-10 h-10 border border-champagne-gold/50 text-deep-plum hover:bg-soft-blush transition-colors duration-state-change"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-6 border-b border-champagne-gold/30 pt-4">
          <button
            type="button"
            onClick={() => {
              setMode('apply');
              setConfirmedDossier(null);
              setError(null);
            }}
            className={`pb-3 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-b transition-colors duration-state-change ${
              mode === 'apply'
                ? 'border-deep-plum text-deep-plum'
                : 'border-transparent text-muted-charcoal hover:text-deep-plum'
            }`}
          >
            Personal Application
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('nominate');
              setConfirmedDossier(null);
              setError(null);
            }}
            className={`pb-3 font-label text-label-md uppercase whitespace-nowrap shrink-0 border-b transition-colors duration-state-change ${
              mode === 'nominate'
                ? 'border-deep-plum text-deep-plum'
                : 'border-transparent text-muted-charcoal hover:text-deep-plum'
            }`}
          >
            Peer Nomination
          </button>
        </div>

        {confirmedDossier ? (
          <div className="py-8 flex flex-col gap-6">
            <div className="bg-soft-blush border border-champagne-gold/60 p-6 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-deep-plum">
                <span className="inline-flex items-center justify-center w-7 h-7 border border-champagne-gold bg-ivory">
                  <Check className="w-4 h-4 text-deep-plum" />
                </span>
                <span className="font-label text-label-md uppercase">
                  Dossier Recorded · Reference <span className="tabular-nums">{confirmedDossier.id}</span>
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-deep-plum">
                {confirmedDossier.mode === 'apply'
                  ? 'Your candidacy has been received by the Council.'
                  : `Your nomination for ${confirmedDossier.nomineeName} has been logged.`}
              </h3>
              <p className="font-body text-body-md text-charcoal">
                A member of our Founding Council in {confirmedDossier.chapter} reviews every submission personally and responds within five business days under strict confidence.
              </p>
              <div className="pt-3 border-t border-champagne-gold/40 grid grid-cols-1 sm:grid-cols-2 gap-2 font-body text-body-sm text-muted-plum">
                <span>Track: {confirmedDossier.track}</span>
                <span>Chapter: {confirmedDossier.chapter}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setConfirmedDossier(null)}
                className="font-label text-label-md uppercase text-deep-plum border-b border-champagne-gold pb-1 hover:text-muted-plum transition-colors"
              >
                Submit Another Dossier
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-deep-plum text-ivory px-6 py-3 rounded-sm font-label text-label-lg uppercase hover:bg-muted-plum transition-colors"
              >
                Return to Aurelia
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 flex flex-col gap-5" noValidate>
            {mode === 'apply' && (
              <div>
                <label className="block font-label text-label-sm uppercase text-muted-plum mb-2">
                  Residency &amp; Fellowship Track
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TRACK_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTrack(option)}
                      className={`text-left p-3 border text-body-sm transition-colors duration-state-change ${
                        track === option
                          ? 'bg-soft-blush border-deep-plum text-deep-plum font-normal'
                          : 'bg-light-surface-container-low border-champagne-gold/40 text-charcoal hover:border-champagne-gold'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="aurelia-name" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                  {mode === 'apply' ? 'Full Name' : 'Your Full Name'}
                </label>
                <input
                  id="aurelia-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                />
              </div>
              <div>
                <label htmlFor="aurelia-email" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                  Direct Email
                </label>
                <input
                  id="aurelia-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@houseatelier.com"
                  className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="aurelia-role" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                  {mode === 'apply' ? 'Title & Organization' : 'Your Title & Organization'}
                </label>
                <input
                  id="aurelia-role"
                  type="text"
                  value={roleAndOrg}
                  onChange={(e) => setRoleAndOrg(e.target.value)}
                  placeholder="Founder & CEO, Atelier Ventures"
                  className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                />
              </div>
              <div>
                <label className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                  Primary Salon Chapter
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {CHAPTER_OPTIONS.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setChapter(city)}
                      className={`py-2.5 border font-body text-body-sm transition-colors duration-state-change whitespace-nowrap ${
                        chapter === city
                          ? 'bg-deep-plum text-ivory border-deep-plum'
                          : 'bg-light-surface-container-low text-charcoal border-champagne-gold/50 hover:border-champagne-gold'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {mode === 'nominate' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-champagne-gold/30">
                <div>
                  <label htmlFor="nominee-name" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                    Nominee Full Name
                  </label>
                  <input
                    id="nominee-name"
                    type="text"
                    value={nomineeName}
                    onChange={(e) => setNomineeName(e.target.value)}
                    placeholder="Dr. Clara Lindholm"
                    className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                  />
                </div>
                <div>
                  <label htmlFor="nominee-role" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                    Nominee Stewardship Role
                  </label>
                  <input
                    id="nominee-role"
                    type="text"
                    value={nomineeRole}
                    onChange={(e) => setNomineeRole(e.target.value)}
                    placeholder="Managing Partner, Nordic BioCapital"
                    className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="aurelia-notes" className="block font-label text-label-sm uppercase text-muted-plum mb-1.5">
                {mode === 'apply'
                  ? 'Current Inflection Point & Counsel Sought'
                  : 'Stewardship Context & Endorsement'}
              </label>
              <textarea
                id="aurelia-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  mode === 'apply'
                    ? 'Share the decisions, governance transition, or next chapter you are stewarding...'
                    : 'Share how you know this leader and the perspective she brings to an off-the-record table...'
                }
                className="w-full bg-light-surface-container-low border border-champagne-gold/50 px-3.5 py-2.5 font-body text-body-md text-charcoal focus:outline-none focus:border-deep-plum resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-body text-body-sm text-deep-plum bg-soft-blush border border-deep-plum/30 px-3.5 py-2.5">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-champagne-gold/30">
              <span className="font-body text-body-sm text-muted-charcoal">
                Reviewed strictly under the Aurelia Confidentiality Charter.
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-deep-plum text-ivory px-8 py-3.5 rounded-sm font-label text-label-lg uppercase hover:bg-muted-plum transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {mode === 'apply' ? 'Submit Application' : 'Submit Nomination'}
              </button>
            </div>
          </form>
        )}

        {savedDossiers.length > 0 && !confirmedDossier && (
          <div className="mt-6 pt-4 border-t border-champagne-gold/30">
            <span className="font-label text-label-sm uppercase text-muted-plum block mb-2">
              Recently Recorded Submissions (<span className="tabular-nums">{savedDossiers.length}</span>)
            </span>
            <div className="flex flex-col gap-2 max-h-28 overflow-y-auto">
              {savedDossiers.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 text-body-sm bg-light-surface-container-low border border-champagne-gold/30 px-3 py-2"
                >
                  <span className="text-deep-plum truncate">
                    <span className="tabular-nums font-medium">{item.id}</span> ·{' '}
                    {item.mode === 'nominate' ? `Nomination: ${item.nomineeName}` : item.track}
                  </span>
                  <span className="text-muted-charcoal shrink-0">{item.chapter}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
