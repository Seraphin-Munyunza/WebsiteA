export interface MentorshipPillar {
  id: string;
  title: string;
  summary: string;
  cadence: string;
  focusAreas: string[];
  stewardNote: string;
}

export interface RetreatItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface RetreatSanctuary {
  id: 'val-dorcia' | 'kyoto';
  kicker: string;
  location: string;
  dates: string;
  title: string;
  summary: string;
  ctaLabel: string;
  variant: 'blush' | 'ivory';
  totalPlaces: number;
  initialRemaining: number;
  tuition: string;
  estate: string;
  stewards: string;
  itinerary: RetreatItineraryDay[];
}

export interface SalonEvent {
  id: string;
  city: 'London' | 'New York' | 'Paris' | 'Zurich';
  date: string;
  title: string;
  venue: string;
  host: string;
  topic: string;
  seatsRemaining: number;
}

export interface JournalDispatch {
  id: string;
  issue: string;
  title: string;
  author: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const AURELIA_IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrBkxlLO9loUv0nE92S4kqz-Mi_NtE_EPk19AwBao79Zdr0-lmf20s0tQq5AGFvD6AzNRsmxmtK3sY2ATvzzrd1zkRZobab950P4djoGibPvPUtM9N4zxNm3EqjEmiaKVjGJF8nSwYzjG6GMhpo9FPiHUP6A3DVTKrKrt9CfhHvVpTXdz5ASV2n5VODiK3VMMY-glmi-doqdWe2HpJ-PUPGapqS6U6V-6w5-_UW1B-Ql7KFCPbH7hf0gVwRS9zea0Q',
  mentorship: 'https://lh3.googleusercontent.com/aida/ALJJyrBGq-U2M38cfvaq65HAVeom-hxsutLOyinzodK9WVgzSO5PAMtT_Tf_ryl5u9CuHQH2eLZYc1BD9i0udfdHOSt15y-8CEt7NroDDFzjM2AF9i9XKaaiUiXoVDhLsSnxjH0LG6OL2AI94GP4z86klf-3t8tujs_upVYg0J0_s6qHL2vOyIkoIHVuaf4Nm3iIDtVydKFiOj38LwuqWsp1dWsoT6StiBjsf-jq0GWbFswZ5uW_DaOOSgBKyCCZLu_R',
  retreat: 'https://lh3.googleusercontent.com/aida/ALJJyrDJExvVkDN6nV_TeEa3pNYyjNzLmXHHMWCrjWRBuIj2PnD1d5s7KjJAh-KG1g8FZwJDKC8iyP4FKa7JtGvndHb3qNZKXEvUBt5t2EA2IQfpaI_48RkvSkxmFWfCL5o3Z6hEYSeR-pB4TbvYAC7kBXpvo0AItEv8sggcy4vI_whESTPQx7nzC6WABol6Qaf-gGzpqygkttBePkJw3ZJr3v0ev9XJiXqZdFK0Iyx2Inq5wKuYna97UQ',
  salon: 'https://lh3.googleusercontent.com/aida/ALJJyrBA6VkH8fLMYYzqslMqA16YmAZLaINcVyfYMnHfVVAo-0up6vfy-zKg35w6p1jA6nguomsLsClVPY7gOXQHZxtrbn9dcRLqAzCmv6gaeEfdG-9f_R2F9RmsdY4gYw-_aDNXg6RxnVUOcp5uPpIJLtegsf9HjslQLvzED2rsUEq2PLdSgY34NWWZRJcI2nSzdYv7JRF81aN5Fql4MoDxI79zmKyS5pJ5YAf8Jtqr0_zqGESfBsh1P7xarg',
};

export const MENTORSHIP_PILLARS: MentorshipPillar[] = [
  {
    id: 'founder-counsel',
    title: '1:1 Founder Counsel',
    summary: 'Bi-weekly private sessions tailored to scale, governance, and exits.',
    cadence: '12 private sessions over 6 months · Direct off-cycle counsel',
    focusAreas: [
      'Capital structuring & secondary liquidity strategy',
      'Executive team architecture through inflection stages',
      'Founder succession, M&A negotiation, and stewardship',
    ],
    stewardNote: 'Paired with a seated founder or general partner who has led through comparable scale.',
  },
  {
    id: 'boardroom-readiness',
    title: 'Boardroom Readiness',
    summary: 'Stepping into non-executive directorships and institutional leadership.',
    cadence: 'Monthly mock board simulations · Dossier & committee preparation',
    focusAreas: [
      'Audit, remuneration, and nomination committee fluency',
      'Fiduciary authority in contested strategic votes',
      'Direct introductions to FTSE, S&P, and private equity chairs',
    ],
    stewardNote: 'Guided by sitting independent directors and institutional governance chairs.',
  },
  {
    id: 'sovereign-pacing',
    title: 'Sovereign Pacing',
    summary: 'Aligning ambitious stewardship with longevity and personal stillness.',
    cadence: 'Quarterly rhythm audits · Dedicated somatic & restorative counsel',
    focusAreas: [
      'Protecting cognitive depth against calendar fragmentation',
      'Decision clarity under high public or market scrutiny',
      'Multi-decade vitality for enduring creative and executive work',
    ],
    stewardNote: 'Designed so leadership compounds across decades rather than exhausting its steward.',
  },
];

export const RETREAT_SANCTUARIES: RetreatSanctuary[] = [
  {
    id: 'val-dorcia',
    kicker: "Val d'Orcia, Italy — October 14–19",
    location: "Val d'Orcia, Tuscany",
    dates: 'October 14–19, 2026',
    title: 'The Autumn Sanctuary',
    summary:
      'A private sixteenth-century estate overlooking cypress hills. Focused on long-horizon vision, creative renewal, and intimate table dialogue.',
    ctaLabel: 'Reserve a Place',
    variant: 'blush',
    totalPlaces: 12,
    initialRemaining: 4,
    tuition: '€9,800 · Private Wing Suite & All Table Provisions',
    estate: 'Tenuta di San Quirico — 420 private hectares of olive groves, thermal limestone baths, and a fifteenth-century library.',
    stewards: 'Chaired by Claire Beaumont (Former Managing Partner, Beaufort Capital) & Dr. Elena Rossi (Governance Fellow, Bocconi).',
    itinerary: [
      {
        day: 'Day I · Arrival',
        title: 'Threshold & Candlelit Welcome',
        description: 'Private transfers from Florence. Evening aperture dinner under the loggia without introductions of title or firm.',
      },
      {
        day: 'Day II · Horizon',
        title: 'The Ten-Year Ledger',
        description: 'Morning silence in the cypress cloister followed by small-table examination of legacy capital and institutional commitments.',
      },
      {
        day: 'Day III · Somatic',
        title: 'Thermal Stillness & Studio Walk',
        description: 'Private access to Bagno Vignoni thermal springs and afternoon dialogue with Tuscan architectural conservationists.',
      },
      {
        day: 'Day IV · Counsel',
        title: 'Chatham House Crucible',
        description: 'Peer boardrooms of four around the hearth—candid counsel on the single most consequential decision each member carries.',
      },
      {
        day: 'Day V · Departure',
        title: 'The Quiet Covenant',
        description: 'Morning letter-writing ritual, closing breakfast in the orchard, and private departure transfers.',
      },
    ],
  },
  {
    id: 'kyoto',
    kicker: 'Kyoto, Japan — March 8–13',
    location: 'Higashiyama, Kyoto',
    dates: 'March 8–13, 2027',
    title: 'The Vernal Residency',
    summary:
      'Five days of quiet study in Higashiyama. Guided tea ceremonies, architectural walks, and candid peer counsel on institutional legacy.',
    ctaLabel: 'Request Dossier',
    variant: 'ivory',
    totalPlaces: 12,
    initialRemaining: 7,
    tuition: '$11,200 · Private Ryokan Pavilion & Cultural Patronage',
    estate: 'A restored Meiji-era timber residence tucked behind private cedar gardens near Nanzen-ji.',
    stewards: 'Chaired by Haruka Sato (Chair, Sato Industrial Holdings) & Naomi Lindqvist (Founder, Nordisk Atelier).',
    itinerary: [
      {
        day: 'Day I · Arrival',
        title: 'Cedar Gate & Evening Kaiseki',
        description: 'Private arrival in Kyoto. Intimate eight-course seasonal kaiseki hosted in the main tatami hall.',
      },
      {
        day: 'Day II · Permanence',
        title: 'Century-Scale Stewardship',
        description: 'Private study with a fourth-generation Kyoto craftsman family on multi-generational governance and restraint.',
      },
      {
        day: 'Day III · Silence',
        title: 'Chado & Temple Gardens',
        description: 'Dawn zazen at a private sub-temple followed by an unhurried Urasenke tea ceremony and garden walk.',
      },
      {
        day: 'Day IV · Council',
        title: 'Architecture of Decisions',
        description: 'Afternoon peer councils on succession, board chair transitions, and stepping beyond founder identity.',
      },
      {
        day: 'Day V · Departure',
        title: 'Morning Tea & Closure',
        description: 'Closing reflections over matcha and wagashi before Shinkansen departures to Tokyo.',
      },
    ],
  },
];

export const EVENING_SALONS: SalonEvent[] = [
  {
    id: 'salon-london',
    city: 'London',
    date: 'November 5, 2026',
    title: 'Capital Patience & Founder Independence',
    venue: 'Private Townhouse, Mount Street, Mayfair',
    host: 'Hosted by Lady Victoria Ashworth & Mireille Laurent',
    topic: 'An off-the-record supper for twelve founders and chairs navigating secondary liquidity and long-term control.',
    seatsRemaining: 3,
  },
  {
    id: 'salon-newyork',
    city: 'New York',
    date: 'November 19, 2026',
    title: 'The Quiet Boardroom: Activism, Ethics & Scale',
    venue: 'Private Library, Mercer Street, SoHo',
    host: 'Hosted by Simone Vance, Lead Independent Director',
    topic: 'Candlelit dialogue on steering public and growth-stage boards through geopolitical and AI transitions.',
    seatsRemaining: 2,
  },
  {
    id: 'salon-paris',
    city: 'Paris',
    date: 'December 3, 2026',
    title: 'Cultural Houses & Enduring Taste',
    venue: 'Hôtel Particulier, Rue de l’Université, 7th Arr.',
    host: 'Hosted by Camille Moreau, Maison Moreau',
    topic: 'How heritage luxury and contemporary technology leaders build institutions that outlast quarterly cycles.',
    seatsRemaining: 4,
  },
  {
    id: 'salon-zurich',
    city: 'Zurich',
    date: 'January 21, 2027',
    title: 'Stewardship of Family & Sovereign Capital',
    venue: 'Private Salon, Talstrasse, Paradeplatz',
    host: 'Hosted by Dr. Annika Weber',
    topic: 'Cross-border philanthropy, deep-tech allocation, and multi-generational family office governance.',
    seatsRemaining: 5,
  },
];

export const JOURNAL_DISPATCHES: JournalDispatch[] = [
  {
    id: 'discipline-of-stillness',
    issue: 'Vol. IV · Autumn Dispatch',
    title: 'The Discipline of Stillness in Capital Allocation',
    author: 'Claire Beaumont, Founding Council',
    readTime: '6 min read',
    excerpt:
      'Why the most consequential strategic decisions are rarely made inside back-to-back calendars—and how senior women protect the quiet required to think.',
    body: [
      'Across twenty years of sitting beside founders prior to major acquisitions, restructurings, or public listings, a striking pattern emerges: errors of strategy almost never stem from a shortage of data. They stem from a shortage of unhurried interior space.',
      'Modern executive life rewards visible velocity—immediate replies, crowded advisory boards, and performative certainty. Yet stewardship of enduring enterprises demands the opposite posture: the willingness to step out of the noise long enough to distinguish urgency from consequence.',
      'At Aurelia, every residency begins with twenty-four hours free of biographical performance. Without titles, valuations, or decks on the table, leaders rediscover the clarity that built their work in the first place.',
    ],
  },
  {
    id: 'chatham-house-covenant',
    issue: 'Vol. IV · Governance Essay',
    title: 'Chatham House Rule & the Modern Boardroom',
    author: 'Simone Vance, Governance Chair',
    readTime: '5 min read',
    excerpt:
      'What changes when women at the highest level of institutional authority can ask the unfiltered question before the formal vote.',
    body: [
      'As responsibility rises, the room of peers with whom one can speak without strategic posturing shrinks dramatically. Advice from investors carries mandate; counsel from direct reports carries hierarchy.',
      'Our Advisory Tables bring together eight non-competing leaders across industries—from biotech founders to museum directors and managing partners—bound by an explicit Confidentiality Charter.',
      'When trust is structural rather than social, candor becomes effortless, and decisions that once took quarters of hesitation resolve in an evening.',
    ],
  },
];

export const MEMBERSHIP_CRITERIA = [
  {
    title: 'Proven Stewardship',
    detail: 'Founders of scaled enterprises ($10M+ revenue or institutional backing), C-suite executives, managing partners, or non-executive directors.',
  },
  {
    title: 'Generosity of Counsel',
    detail: 'Members enter as peers who listen deeply and share hard-won operational truth without self-promotion.',
  },
  {
    title: 'Strict Confidentiality',
    detail: 'Every salon, advisory table, and mentorship residency operates under binding Chatham House Rule.',
  },
  {
    title: 'Intentional Attendance',
    detail: 'Cohorts are capped at 24 new fellows per season to preserve intimacy across London, New York, Paris, and Zurich.',
  },
];
