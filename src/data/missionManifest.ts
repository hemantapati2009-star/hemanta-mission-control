export type PayloadCategory =
  | 'ASTRONOMY & RESEARCH'
  | 'ENGINEERING & SYSTEMS'
  | 'FABRICATION & STAGE';

export interface PayloadEntry {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: PayloadCategory;
  year: string;
  status: 'ACTIVE' | 'DEPLOYED' | 'VERIFIED' | 'ARCHIVED';
  telemetryTag: string;
  problemOrHypothesis: string;
  technicalArchitecture: string;
  verifiedOutcomes: string[];
  collaborators?: string;
  tags: string[];
  schematic: 'iasc' | 'aarm' | 'rover' | 'topology' | 'mars-sim' | 'exoplanet' | 'stage';
  externalUrl?: string;
}

export interface FieldCard {
  id: string;
  indexLabel: string;
  location: string;
  year: string;
  title: string;
  caption: string;
  metric: string;
  accent: 'orange' | 'amber' | 'slate';
}

export type HonourTier = 'INTERNATIONAL' | 'NATIONAL' | 'STATE' | 'DISTRICT';
export type HonourDomain = 'ASTRONOMY & STEM' | 'MUN & POLICY' | 'SPEAKING & ARTS';

export interface HonourRecord {
  id: string;
  tier: HonourTier;
  domain: HonourDomain;
  year: string;
  title: string;
  organization: string;
  detail: string;
  featured?: boolean;
}

export interface OpticsFrame {
  id: string;
  camCode: string;
  year: string;
  title: string;
  summary: string;
  channel: 'RESEARCH' | 'STAGE' | 'ASTRONOMY' | 'DIPLOMACY';
  url?: string;
}

export const MISSION_MANIFEST = {
  director: {
    callsign: 'HP-01',
    missionId: 'LCC-39A // HEMANTA PATI',
    name: 'Hemanta Pati',
    roleLine: 'STUDENT · ASTROPHYSICS & AEROSPACE RESEARCHER · BUILDER · SPEAKER',
    email: 'hemanta.pati.2009@gmail.com',
    linkedin: 'https://www.linkedin.com/in/hemanta-pati-16045a3a1',
    legacySite: 'https://hemantapati.lovable.app',
    location: 'CIRS, Siruvani Foothills, Coimbatore, India',
    graduation: 'Grade 11 (CBSE & IB) · Class of 2028',
    heroBio:
      'I am a Grade 11 science enthusiast committed to applying physics, planetary engineering, and public policy to real-world challenges. Having discovered 2 provisional asteroids with IASC and ranked 26 nationally in the National Astronomy Challenge, I aspire to become an astrophysicist, aerospace engineer, and cosmologist bridging frontier science and society.',
    aboutLead:
      'From building the Automatic Animal Repelling Machine (AARM) for rural farmers and modeling non-slip Martian rover wheels to mapping cosmic filaments with algebraic topology, I treat every discipline as an interconnected mission.',
  },

  heroMetrics: [
    { code: 'OBS-01', value: '2 + 6', label: 'Provisional & Preliminary Asteroids (IASC)' },
    { code: 'RANK-02', value: 'AIR 26', label: 'National Astronomy Challenge' },
    { code: 'LOG-03', value: '47', label: 'Verified International, National, State & MUN Honours' },
    { code: 'SIM-04', value: '8 TEAMS', label: 'Terra Rubra Offline Mars Simulation' },
  ],

  manifestoBeats: [
    {
      step: '01 / OBSERVE',
      headline: 'Read the sky with',
      emphasis: 'empirical rigor.',
      body: 'Blinking FITS plates for Near-Earth Asteroids (WG-59, WY-38) and extracting NASA TESS transit light curves.',
    },
    {
      step: '02 / MODEL',
      headline: 'Translate nature into',
      emphasis: 'first-principles math.',
      body: 'Applying Bekker-Wong regolith terramechanics and persistent homology Betti curves to planetary & cosmic structures.',
    },
    {
      step: '03 / FABRICATE',
      headline: 'Build hardware that',
      emphasis: 'solves human stakes.',
      body: 'Prototyping the AARM agricultural deterrent, zero-internet Mars crisis sims, and load-bearing theatrical stage rigs.',
    },
    {
      step: '04 / ADVOCATE',
      headline: 'Carry science into',
      emphasis: 'diplomacy & policy.',
      body: 'From TED-Ed and Yuva Samvaad stages to Best Delegate policy drafting at Model UN committees.',
    },
  ],

  capabilities: [
    { axis: 'ASTROMETRY & TESS', score: 94, detail: 'IASC FITS plate-blinking (WG-59, WY-38), Astrometrica & Python photometry' },
    { axis: 'TERRAMECHANICS', score: 90, detail: 'Bekker-Wong pressure-sinkage & grouser slip analysis across 5 Mars missions' },
    { axis: 'COSMIC TOPOLOGY', score: 86, detail: 'Vietoris-Rips filtrations & persistent homology (β0, β1, β2) on galaxy clouds' },
    { axis: 'HARDWARE & AARM', score: 91, detail: 'Sensor-triggered wildlife deterrent prototype & 3-wheel chariot fabrication' },
    { axis: 'CRISIS SYSTEMS', score: 93, detail: 'Terra Rubra 8-team offline Mars station architecture & isometric telemetry' },
    { axis: 'MUN & ORATORY', score: 96, detail: 'Best Delegate (CHEMUN), TED-Ed Speaker, Yuva Samvaad & Sanskrit Rank 9' },
  ],

  payloads: [
    {
      id: 'pld-iasc',
      code: 'PLD-01',
      title: 'IASC Asteroid Search Campaign — WG-59 & WY-38',
      subtitle: '6 Preliminary + 2 Provisional Main-Belt Discoveries',
      category: 'ASTRONOMY & RESEARCH',
      year: '2025',
      status: 'VERIFIED',
      telemetryTag: 'MPC PROVISIONAL // WG-59 & WY-38',
      problemOrHypothesis:
        'Tracking faint moving Near-Earth and Main-Belt objects across sequential Pan-STARRS FITS exposures requires separating genuine orbital motion from hot pixels and astrometric noise.',
      technicalArchitecture:
        'Analyzed multi-epoch FITS sky-survey image sets in Astrometrica under the International Astronomical Search Collaboration (IASC), performing blinking vector verification and SNR validation.',
      verifiedOutcomes: [
        '6 Preliminary detections logged across official IASC search campaigns',
        '2 Provisional asteroid designations confirmed: WG-59 and WY-38',
        'Executed collaborative astrometric verification with co-researcher Lakshya Daga',
      ],
      collaborators: 'Lakshya Daga',
      tags: ['IASC', 'ASTROMETRICA', 'FITS BLINKING', 'PROVISIONAL ASTEROIDS'],
      schematic: 'iasc',
    },
    {
      id: 'pld-aarm',
      code: 'PLD-02',
      title: 'AARM — Automatic Animal Repelling Machine',
      subtitle: 'Humane Agricultural Intrusion Deterrent Prototype',
      category: 'ENGINEERING & SYSTEMS',
      year: '2023 – PRESENT',
      status: 'ACTIVE',
      telemetryTag: 'FIELD HARDWARE // SENSOR ARRAY',
      problemOrHypothesis:
        'Farmers in rural India suffer severe crop and livelihood loss from wildlife intrusion while lacking an affordable, automated, non-harmful deterrent.',
      technicalArchitecture:
        'Designed a perimeter-sensing automated system that detects approaching wildlife signatures and triggers targeted non-harmful acoustic/optical repelling sequences without requiring constant manual watch.',
      verifiedOutcomes: [
        'Functional hardware prototype built and field-tested with co-founders',
        'Zero-harm deterrent approach protecting both rural crops and local fauna',
        'Positioned for pilot agricultural region deployment',
      ],
      collaborators: 'Kanishk CK & Amogh Agarwal',
      tags: ['EMBEDDED SENSORS', 'AGRITECH', 'HARDWARE PROTOTYPE', 'SOCIAL IMPACT'],
      schematic: 'aarm',
    },
    {
      id: 'pld-rover',
      code: 'PLD-03',
      title: 'Non-Slip Mars Rover Wheel Structural Geometry',
      subtitle: 'Martian Regolith Terramechanics Theoretical Paper',
      category: 'ASTRONOMY & RESEARCH',
      year: '2026',
      status: 'ACTIVE',
      telemetryTag: 'THEORETICAL PAPER // BEKKER-WONG',
      problemOrHypothesis:
        'High-porosity Martian regolith causes severe wheel sinkage and slip losses on inclined terrain, threatening mission mobility budgets.',
      technicalArchitecture:
        'Synthesizes in-situ soil parameters from Viking, Pathfinder, MER, Curiosity, and Perseverance with laboratory simulants (JSC Mars-1, MMS, MGS-1), applying Bekker-Wong pressure-sinkage and Janosi-Hanamoto shear models to optimize grouser spacing.',
      verifiedOutcomes: [
        'Comparative terramechanics matrix spanning 5 Mars surface missions & 3 simulants',
        'Parameterized grouser height-to-spacing ratios to curb longitudinal slip',
        'Manuscript prepared for pre-print & undergraduate admissions technical review',
      ],
      tags: ['BEKKER-WONG', 'MARTIAN REGOLITH', 'GROUSER GEOMETRY', 'ROVER MOBILITY'],
      schematic: 'rover',
    },
    {
      id: 'pld-tda',
      code: 'PLD-04',
      title: 'Topological Data Analysis in Cosmology',
      subtitle: 'Persistent Homology of Cosmic Web Filaments & Voids',
      category: 'ASTRONOMY & RESEARCH',
      year: '2026',
      status: 'ACTIVE',
      telemetryTag: 'MATHEMATICAL PAPER // BETTI CURVES',
      problemOrHypothesis:
        'Two-point correlation statistics alone miss multi-scale connectivity across cosmic clusters, filamentary loops, and topological voids.',
      technicalArchitecture:
        'Constructs Vietoris-Rips simplicial filtrations over galaxy point-cloud distributions in Python to compute Betti numbers (β0, β1, β2) and persistence diagrams robust to observational noise.',
      verifiedOutcomes: [
        'Separated persistent large-scale void/filament signatures from short-lived topological noise',
        'Connected pure algebraic topology concepts with observational cosmology datasets',
      ],
      tags: ['PERSISTENT HOMOLOGY', 'VIETORIS-RIPS', 'COSMIC WEB', 'PYTHON TDA'],
      schematic: 'topology',
    },
    {
      id: 'pld-terra',
      code: 'PLD-05',
      title: 'TERRA RUBRA — Offline Mars Station Crisis Simulator',
      subtitle: '8-Team Multi-Device Competition Platform (COSMOS Club)',
      category: 'ENGINEERING & SYSTEMS',
      year: '2025',
      status: 'DEPLOYED',
      telemetryTag: 'OFFLINE LAN // 100-CREW TELEMETRY',
      problemOrHypothesis:
        'Running an intense inter-school Mars habitat engineering crisis tournament inside school halls requires 100% offline deterministic state sync across 8 team terminals and a main projector.',
      technicalArchitecture:
        'Engineered a zero-internet simulation platform with a Master Admin command console, synchronized team terminals, Live Projector Screen, 2D isometric habitat damage schematics, and a live 100-researcher survival counter.',
      verifiedOutcomes: [
        'Deployed live for 8 competing student teams in a completely offline setting',
        'Authored cascading engineering dilemma trees testing resource & life-support trade-offs',
      ],
      tags: ['OFFLINE WEB APP', 'ISOMETRIC HUD', 'COSMOS CLUB', 'CRISIS SIM'],
      schematic: 'mars-sim',
    },
    {
      id: 'pld-tess',
      code: 'PLD-06',
      title: 'TESS & Astrometrica Exoplanet Transit Photometry',
      subtitle: 'FITS Aperture Photometry & Light-Curve Pipeline',
      category: 'ASTRONOMY & RESEARCH',
      year: '2025',
      status: 'DEPLOYED',
      telemetryTag: 'EXOPLANET PIPELINE // NASA TESS',
      problemOrHypothesis:
        'Extracting millimagnitude planetary transit dips requires accurate astrometric target alignment and stellar flux detrending.',
      technicalArchitecture:
        'Integrates NASA TESS FITS target pixel files with Astrometrica plate-solving and Python detrending scripts to produce phase-folded transit light curves.',
      verifiedOutcomes: [
        'Built reproducible student pipeline from raw FITS frames to phase-folded transit curves',
        'Automated baseline trend removal to highlight periodic transit depth',
      ],
      tags: ['NASA TESS', 'FITS PHOTOMETRY', 'LIGHT CURVES', 'PYTHON'],
      schematic: 'exoplanet',
    },
    {
      id: 'pld-stage',
      code: 'PLD-07',
      title: 'Theatrical Set Architecture & 3-Wheel Chariot',
      subtitle: 'Descendants Full-Scale Stage Fabrication',
      category: 'FABRICATION & STAGE',
      year: '2025',
      status: 'ARCHIVED',
      telemetryTag: 'PHYSICAL FAB // STAGE RIGGING',
      problemOrHypothesis:
        'Dual-world high school stage storytelling demanded rapid backstage set transitions alongside safe, load-bearing rolling mechanical props.',
      technicalArchitecture:
        'Designed modular Auradon courtyard flats, hand-sprayed Isle of the Lost graffiti cloth backdrops, an interactive Maleficent staff prop, and a custom three-wheel draped chariot.',
      verifiedOutcomes: [
        'Engineered load-bearing 3-wheel rolling chariot used live on stage',
        'Coordinated structural carpentry, prop fabrication, and lighting cue choreography',
      ],
      tags: ['3-WHEEL CHARIOT', 'MODULAR SETS', 'PROP ENGINEERING', 'STAGE DESIGN'],
      schematic: 'stage',
    },
  ] as PayloadEntry[],

  fieldDeck: [
    {
      id: 'fd-01',
      indexLabel: '01 / 07',
      location: 'SIRUVANI FOOTHILLS, COIMBATORE',
      year: '2022 – PRESENT',
      title: 'Chinmaya International Residential School',
      caption:
        'The turning point. Grade 7 through Grade 11 (CBSE & IB) — where discipline, values, and residential independence turned curiosity into independent research.',
      metric: 'CLASS OF 2028 // DUAL TRACK',
      accent: 'orange',
    },
    {
      id: 'fd-02',
      indexLabel: '02 / 07',
      location: 'CIRS AUDITORIUM // TED-ED STAGE',
      year: '2025',
      title: 'TED-Ed Talk: "For Every Drop Of Lies, Create a Storm of Truth"',
      caption:
        'Stepped onto the TED-Ed stage to advocate for empirical clarity, intellectual courage, and bridging science with civic responsibility.',
      metric: 'TED-ED SPEAKER // NATIONAL VOICE',
      accent: 'amber',
    },
    {
      id: 'fd-03',
      indexLabel: '03 / 07',
      location: 'PAN-STARRS / IASC CAMPAIGN',
      year: '2025',
      title: 'Provisional Asteroid Discoveries: WG-59 & WY-38',
      caption:
        'Verified 6 preliminary detections and 2 provisional Main-Belt asteroid designations alongside Lakshya Daga using multi-epoch FITS blinking.',
      metric: '2 PROVISIONAL // 6 PRELIMINARY',
      accent: 'orange',
    },
    {
      id: 'fd-04',
      indexLabel: '04 / 07',
      location: 'PROTOTYPE BENCH // RURAL AGRITECH',
      year: '2023 – PRESENT',
      title: 'Automatic Animal Repelling Machine (AARM)',
      caption:
        'Co-founded and built a humane sensor-driven hardware prototype with Kanishk CK and Amogh Agarwal to prevent wildlife crop loss without harming animals.',
      metric: 'FIELD PROTOTYPE TESTED',
      accent: 'slate',
    },
    {
      id: 'fd-05',
      indexLabel: '05 / 07',
      location: 'IIT MADRAS & VEDIC VIDYA KENDRA',
      year: '2024 – 2026',
      title: 'RAM-TP National Mathematical & Astronomy Camps',
      caption:
        'Selected across three consecutive editions (2024 CIRS, 2025 Vedic Vidya Kendra, 2026 IIT Madras) for intensive physics and mathematical problem-solving.',
      metric: '3x NATIONAL CAMP FELLOW',
      accent: 'amber',
    },
    {
      id: 'fd-06',
      indexLabel: '06 / 07',
      location: 'MODEL UN & GIRL UP WORKSHOPS',
      year: '2024 – 2026',
      title: 'Policy Diplomacy & Community Leadership',
      caption:
        'From Best Delegate (CHEMUN UNGA3/SOCHUM) and CIRSMUN Special Mention to leading offline Girl Up gender-equity workshops for middle-schoolers.',
      metric: '5+ MUN AWARDS // GIRL UP LEAD',
      accent: 'orange',
    },
    {
      id: 'fd-07',
      indexLabel: '07 / 07',
      location: 'STAGE PRODUCTION & NCC TRAINING',
      year: '2025',
      title: 'Custom 3-Wheel Chariot & NCC Annual Camp',
      caption:
        'Balanced National Cadet Corps (NCC) discipline and 108 Surya Namaskar endurance with fabricating full-scale stage sets and rolling props for Descendants.',
      metric: 'HANDS-ON FABRICATION & GRIT',
      accent: 'slate',
    },
  ] as FieldCard[],

  honours: [
    // INTERNATIONAL
    {
      id: 'h-01',
      tier: 'INTERNATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2025',
      title: 'IASC Asteroid Search Campaign — 2 Provisional & 6 Preliminary',
      organization: 'International Astronomical Search Collaboration (with Lakshya Daga)',
      detail: 'Confirmed provisional asteroid designations WG-59 and WY-38 plus 6 preliminary detections.',
      featured: true,
    },
    {
      id: 'h-02',
      tier: 'INTERNATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'Quantum Vault International Sci-Pi Quiz — Top 10% Worldwide',
      organization: 'Quantum Vault International',
      detail: 'Placed in the top decile globally across quantitative science & reasoning.',
    },
    {
      id: 'h-03',
      tier: 'INTERNATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'Quantum Vault International EnviroQuiz — Top 30% Worldwide',
      organization: 'Quantum Vault International',
      detail: 'Global environmental systems & sustainability assessment.',
    },
    {
      id: 'h-04',
      tier: 'INTERNATIONAL',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'Jackhi Book of World Records — Rising Artist',
      organization: 'Jackhi Book of World Records',
      detail: 'Recognized for fine-arts composition and visual craft.',
    },

    // NATIONAL
    {
      id: 'h-05',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2025',
      title: 'National Astronomy Challenge — National Rank 26',
      organization: 'National Astronomy Challenge (India)',
      detail: 'Ranked 26th nationally across astrophysics, celestial mechanics, and observational astronomy.',
      featured: true,
    },
    {
      id: 'h-06',
      tier: 'NATIONAL',
      domain: 'SPEAKING & ARTS',
      year: '2026',
      title: 'Sanskrit Olympiad — National Rank 9 (State Rank 2)',
      organization: 'National Sanskrit Olympiad',
      detail: 'Ranked 9th across India and 2nd in Tamil Nadu.',
      featured: true,
    },
    {
      id: 'h-07',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2026',
      title: 'Best Delegate — Switzerland (UNGA3 / SOCHUM)',
      organization: 'CHEMUN',
      detail: 'Top committee honour for policy leadership on deepfakes, digital extremism, and Korean Peninsula stability.',
      featured: true,
    },
    {
      id: 'h-08',
      tier: 'NATIONAL',
      domain: 'SPEAKING & ARTS',
      year: '2025',
      title: 'TED-Ed & Yuva Samvaad National Speaker',
      organization: 'TED-Ed / Yuva Samvaad National Forum',
      detail: 'Delivered "For Every Drop Of Lies, Create a Storm of Truth" and national youth inquiry talks.',
      featured: true,
    },
    {
      id: 'h-09',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2026',
      title: 'RAM-TP 2026 National Camp — IIT Madras',
      organization: 'IIT Madras / RAM-TP',
      detail: 'Selected for advanced residential mathematics & physics training at IIT Madras.',
    },
    {
      id: 'h-10',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2025',
      title: 'RAM-TP 2025 National Camp — Vedic Vidya Kendra',
      organization: 'RAM-TP National Camp',
      detail: 'Second consecutive national mathematics & theoretical problem-solving camp.',
    },
    {
      id: 'h-11',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'RAM-TP 2024 National Camp (Grade 9 at CIRS)',
      organization: 'RAM-TP National Camp',
      detail: 'Selected in Grade 9 for intensive math & physics mentorship.',
    },
    {
      id: 'h-12',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'ESRO Magica — ISRO Course Completion',
      organization: 'ESRO Magica / ISRO Curriculum',
      detail: 'Completed foundational orbital mechanics and spaceflight engineering coursework.',
    },
    {
      id: 'h-13',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2026',
      title: 'Special Mention — Israel (SPECPOL)',
      organization: "CIRSMUN '26",
      detail: 'Commended for committee strategy and resolution drafting in Special Political & Decolonization.',
    },
    {
      id: 'h-14',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2025',
      title: 'Verbal Mention — Ukraine (DISEC)',
      organization: "CIRSMUN '25",
      detail: 'Recognized for security diplomacy in Disarmament & International Security.',
    },
    {
      id: 'h-15',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2024',
      title: 'IIMUN Championship Trophy — Outstanding Delegate & Verbal Honour',
      organization: "IIMUN '24 (Trilateral Summit)",
      detail: 'Represented Finance Minister of Pakistan; helped school delegation win Overall Champions.',
    },
    {
      id: 'h-16',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2024',
      title: 'Verbal Mention — Yemen',
      organization: "CIRSMUN '24",
      detail: 'Recognized for bloc building and committee negotiation.',
    },
    {
      id: 'h-17',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'Atal Tinkering Lab — Smart India Hackathon (SIH) Registration',
      organization: 'Atal Innovation Mission / SIH',
      detail: 'Registered student hardware/systems innovation under ATL mentorship.',
    },
    {
      id: 'h-18',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'National Science & Math Day Quiz — 2nd Place',
      organization: 'National Science & Math Day',
      detail: 'Runner-up finish in rapid-fire STEM and quantitative reasoning.',
    },
    {
      id: 'h-19',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'MATH.BIZ 2024 Residential Camp',
      organization: 'MATH.BIZ',
      detail: 'Applied mathematics, optimization, and quantitative systems camp.',
    },
    {
      id: 'h-20',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'VSSF SPOT — National Finalist (Top 100)',
      organization: 'Vikram Sarabhai Science Foundation',
      detail: 'Selected among Top 100 national finalists in science talent assessment.',
    },
    {
      id: 'h-21',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2024',
      title: 'Model G20 — Promising Delegate',
      organization: 'Model G20 Summit',
      detail: 'Commended for international economic and policy negotiation.',
    },

    // STATE
    {
      id: 'h-22',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'Vidyarthi Vigyan Manthan (VVM) — 3rd Rank State Camp',
      organization: 'Vigyan Prasar / VVM Tamil Nadu',
      detail: 'Podium finish in India’s premier national science talent search state camp.',
      featured: true,
    },
    {
      id: 'h-23',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'NCSTC Science Quiz — State Rank 2',
      organization: 'National Council for Science & Technology Communication',
      detail: '2nd place across Tamil Nadu in state-level science quiz finals.',
    },
    {
      id: 'h-24',
      tier: 'STATE',
      domain: 'MUN & POLICY',
      year: '2024',
      title: 'Niti Nirmaan Policy Making Competition — 2nd Place',
      organization: 'Niti Nirmaan',
      detail: 'Drafted and defended public policy framework for state-level runners-up.',
    },
    {
      id: 'h-25',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'NLC Vigilance Quiz — Tamil Nadu Rank 3 (Coimbatore Rank 1)',
      organization: 'NLC India',
      detail: 'Ranked 1st in Coimbatore District and 3rd across Tamil Nadu.',
    },
    {
      id: 'h-26',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'NLC India & Hindu Tamil Thisai Quiz — 1st Prize',
      organization: 'NLC India & The Hindu Tamil',
      detail: '1st place state-tier quiz honour.',
    },
    {
      id: 'h-27',
      tier: 'STATE',
      domain: 'SPEAKING & ARTS',
      year: '2025',
      title: 'NCC Annual Training Camp',
      organization: 'National Cadet Corps (India)',
      detail: 'Completed residential military discipline, drill, and leadership training.',
    },
    {
      id: 'h-28',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'SOF National Computer Olympiad — Zonal Rank 3',
      organization: 'Science Olympiad Foundation',
      detail: 'Top-3 zonal finish in algorithms and computing.',
    },
    {
      id: 'h-29',
      tier: 'STATE',
      domain: 'ASTRONOMY & STEM',
      year: '2022',
      title: 'SOF National Cyber Olympiad — Distinction Award',
      organization: 'Science Olympiad Foundation',
      detail: 'Awarded Certificate of Distinction.',
    },

    // DISTRICT
    {
      id: 'h-30',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'Mindkraft Science Day — 2nd Prize',
      organization: 'Coimbatore District STEM Forum',
      detail: 'Podium finish in district inter-school science competition.',
    },
    {
      id: 'h-31',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'NLC India Quiz — 1st Prize (Coimbatore)',
      organization: 'NLC India',
      detail: 'District champion in Coimbatore.',
    },
    {
      id: 'h-32',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2024',
      title: 'Experimenta District Science Quiz — 2nd Place',
      organization: 'Coimbatore District Science Forum',
      detail: 'Runner-up finish across Coimbatore schools.',
    },
    {
      id: 'h-33',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2024',
      title: 'Sahodaya District Art Competition — 2nd Place',
      organization: 'Sahodaya School Complex',
      detail: 'District fine-art podium honour.',
    },
    {
      id: 'h-34',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'National Automobile Olympiad — Regional Finals',
      organization: 'ASDC / National Automobile Olympiad',
      detail: 'Qualified for regional automotive engineering finals.',
    },
    {
      id: 'h-35',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2023–2024',
      title: 'SOF International Social Studies Olympiad',
      organization: 'Science Olympiad Foundation',
      detail: 'Recognized for humanities & civic reasoning.',
    },
    {
      id: 'h-36',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'Consistent Academic Excellence 95%+ Merit Awards (Classes 8–10)',
      organization: 'Chinmaya International Residential School',
      detail: '95%+ merit honours across 8 academic subjects.',
    },
    {
      id: 'h-37',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2023',
      title: 'SOF National Science Olympiad (2023)',
      organization: 'Science Olympiad Foundation',
      detail: 'Distinction & school-level honour in scientific reasoning.',
    },
    {
      id: 'h-38',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'Bhagavad Gita Chanting — School Rank 2 & District Rep',
      organization: 'Chinmaya Mission / District Forum',
      detail: 'Selected to represent CIRS at district chanting finals.',
    },
    {
      id: 'h-39',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'G20 Essay Writing — 1st Place',
      organization: 'Inter-School G20 Forum',
      detail: '1st place in policy & global affairs essay composition.',
    },
    {
      id: 'h-40',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: '108 Surya Namaskar Endurance Challenge',
      organization: 'CIRS Athletics & Wellness',
      detail: 'Completed full 108-round endurance discipline challenge.',
    },
    {
      id: 'h-41',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'Shot Put Championship — Second Runner-Up',
      organization: 'CIRS Athletics',
      detail: 'Podium finish in track & field throw event.',
    },
    {
      id: 'h-42',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'Social Science Quiz — 3rd Place',
      organization: 'District Inter-School Quiz',
      detail: 'Top-3 finish in history, geography, and civics.',
    },
    {
      id: 'h-43',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2023',
      title: 'Sahodaya Art Competition — 3rd Position',
      organization: 'Sahodaya School Complex',
      detail: 'District fine-art podium honour.',
    },
    {
      id: 'h-44',
      tier: 'DISTRICT',
      domain: 'ASTRONOMY & STEM',
      year: '2022',
      title: 'SOF National Science Olympiad (2022)',
      organization: 'Science Olympiad Foundation',
      detail: 'Early middle-school Olympiad merit distinction.',
    },
    {
      id: 'h-45',
      tier: 'DISTRICT',
      domain: 'SPEAKING & ARTS',
      year: '2022',
      title: 'Integrated Language Quiz — 1st (Class 7) & 2nd (Class 8)',
      organization: 'CIRS Literary Forum',
      detail: '1st place in Class 7 and 2nd place competing in Class 8 division.',
    },
    {
      id: 'h-46',
      tier: 'NATIONAL',
      domain: 'ASTRONOMY & STEM',
      year: '2025',
      title: 'IASC Asteroid Detection — 6 Preliminary Designations',
      organization: 'IASC / Pan-STARRS Campaign',
      detail: 'Six preliminary moving-object detections logged prior to provisional verification.',
    },
    {
      id: 'h-47',
      tier: 'NATIONAL',
      domain: 'MUN & POLICY',
      year: '2024',
      title: 'IIMUN Championship Trophy — School Overall Champions',
      organization: "IIMUN '24 Delegation",
      detail: 'Key committee contributor to the CIRS delegation winning Overall Champions.',
    },
  ] as HonourRecord[],

  education: [
    {
      period: '2022 – PRESENT',
      grade: 'Grade 7 – Grade 11 (Class of 2028)',
      institution: 'Chinmaya International Residential School (CIRS)',
      location: 'Siruvani Foothills, Coimbatore',
      summary:
        'The turning point. CBSE & IB dual-track academic rigor combined with residential independence, research mentorship, COSMOS Science Club, and Model UN leadership.',
    },
    {
      period: '2014 – 2022',
      grade: 'Nursery – Grade 6',
      institution: 'Shishya BEML Public School',
      location: 'Bengaluru',
      summary: 'Growth & confidence — foundational academics, early science curiosity, and stage participation.',
    },
    {
      period: '2012 – 2014',
      grade: 'Pre-School & Nursery',
      institution: "Kid's Land",
      location: 'Early Foundation',
      summary: 'First creative exploration and foundational learning.',
    },
  ],

  leadershipRoles: [
    {
      code: 'LEAD-01',
      role: 'Co-Founder & Hardware Architect',
      org: 'AARM Agritech Project',
      scope: 'Led sensor-based humane wildlife deterrent prototyping with Kanishk CK & Amogh Agarwal.',
    },
    {
      code: 'LEAD-02',
      role: 'Simulation Architect',
      org: 'COSMOS Science Club (CIRS)',
      scope: 'Built & operated Terra Rubra, an 8-team 100% offline Mars station crisis simulation.',
    },
    {
      code: 'LEAD-03',
      role: 'Senior Delegate',
      org: 'Model United Nations',
      scope: 'Best Delegate (CHEMUN), Special Mention (CIRSMUN ’26), IIMUN Championship delegation contributor.',
    },
    {
      code: 'LEAD-04',
      role: 'Workshop Facilitator',
      org: 'Girl Up Initiative',
      scope: 'Facilitated offline middle-school workshops challenging gender stereotypes.',
    },
    {
      code: 'LEAD-05',
      role: 'Set & Prop Lead',
      org: 'CIRS Stage Production (Descendants)',
      scope: 'Engineered modular dual-world sets, graffiti cloth backdrops, and custom 3-wheel rolling chariot.',
    },
  ],

  opticsStrip: [
    {
      id: 'opt-1',
      camCode: 'OPT-01 // IASC',
      year: '2025',
      title: 'Asteroid WG-59 & WY-38',
      summary: 'Provisional asteroid detections verified in Pan-STARRS FITS plates.',
      channel: 'ASTRONOMY',
    },
    {
      id: 'opt-2',
      camCode: 'OPT-02 // TED-ED',
      year: '2025',
      title: 'Storm of Truth',
      summary: 'TED-Ed Talk at CIRS: "For Every Drop Of Lies, Create a Storm of Truth".',
      channel: 'STAGE',
    },
    {
      id: 'opt-3',
      camCode: 'OPT-03 // AARM',
      year: '2024',
      title: 'AARM Field Prototype',
      summary: 'Automated sensor deterrent guarding crops from wildlife intrusion.',
      channel: 'RESEARCH',
    },
    {
      id: 'opt-4',
      camCode: 'OPT-04 // CHEMUN',
      year: '2026',
      title: 'Best Delegate UNGA3',
      summary: 'Switzerland delegation policy drafting on deepfakes & digital security.',
      channel: 'DIPLOMACY',
      url: 'https://www.linkedin.com/in/hemanta-pati-16045a3a1',
    },
    {
      id: 'opt-5',
      camCode: 'OPT-05 // BEKKER',
      year: '2026',
      title: 'Rover Wheel Grousers',
      summary: 'Martian regolith shear & sinkage modeling across 5 NASA missions.',
      channel: 'RESEARCH',
    },
    {
      id: 'opt-6',
      camCode: 'OPT-06 // TERRA',
      year: '2025',
      title: 'Terra Rubra Mars Sim',
      summary: '8-team offline Mars crisis console for COSMOS Science Club.',
      channel: 'RESEARCH',
    },
    {
      id: 'opt-7',
      camCode: 'OPT-07 // RAM-TP',
      year: '2026',
      title: 'IIT Madras Camp',
      summary: '3rd consecutive RAM-TP National Math & Physics residential camp.',
      channel: 'ASTRONOMY',
    },
    {
      id: 'opt-8',
      camCode: 'OPT-08 // STAGE',
      year: '2025',
      title: '3-Wheel Draped Chariot',
      summary: 'Full-scale theatrical rig & Isle of the Lost graffiti backdrops.',
      channel: 'STAGE',
    },
  ] as OpticsFrame[],
};
