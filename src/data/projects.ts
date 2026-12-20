import type { ProjectItem } from '../types/studio';

/**
 * Verified project catalog for Becora Studio.
 * Paid client work is explicitly distinguished from independent, academic,
 * assessment, and scoped hackathon initiatives.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'juplu',
    title: 'Juplu',
    subtitle: 'Jamstack website modernization, technical SEO, and CMS workflow for a roasted makhana brand.',
    classification: 'Paid Client Work',
    isClientWork: true,
    year: '2026',
    status: 'Live Client Website',
    visualKind: 'juplu',
    overview:
      'Juplu is a flavoured roasted makhana snack brand. Engaged as a freelance client project, this build replaced an earlier server-dependent Python/Django CMS and SQLite implementation with a fast, zero-maintenance Jamstack web application.',
    challenge:
      'The previous server-rendered Django setup required persistent hosting and database upkeep, while the business needed faster page loads, stronger search visibility, straightforward distributor enquiries, and an easy way to update team and product content.',
    contribution:
      'Led the end-to-end frontend architecture, responsive landing page design, technical SEO configuration, Search Console & sitemap setup, Google Business Profile linking, and Git-backed CMS integration.',
    solution:
      'Built a React 18, TypeScript, Vite, and Tailwind CSS application paired with Decap CMS (/admin/) for browser-based content editing and Netlify Forms (with FormSubmit fallback) for distributor enquiries without custom SMTP maintenance.',
    technology: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Decap CMS', 'Netlify Forms', 'Technical SEO'],
    verifiedResults: [
      'Live production website deployed at juplu.in with serverless edge hosting.',
      'Eliminated persistent backend/database maintenance via static Jamstack architecture.',
      'Enabled non-technical team and product updates through Decap CMS (/admin/).',
      'Configured technical SEO metadata, sitemap, Search Console, and distributor enquiry routing.',
    ],
    scopeNote: 'Paid freelance client engagement. Juplu owns the brand, products, and business.',
    links: [
      { label: 'Visit Live Site (juplu.in)', url: 'https://juplu.in', kind: 'live' },
      { label: 'GitHub Repository (juplu2.0)', url: 'https://github.com/bytesofbec/juplu2.0', kind: 'repo' },
      { label: 'Vercel Preview', url: 'https://juplu2-0.vercel.app', kind: 'preview' },
    ],
    screenshots: [
      {
        title: 'Product Showcase & Hero Experience',
        caption: 'Responsive landing page highlighting Juplu’s roasted makhana flavours with brand-aligned palette.',
        type: 'interface',
        highlights: ['Hero banner carousel', 'Flavour cards & nutrition modal', 'Mobile-first navigation'],
      },
      {
        title: 'Decap CMS & Serverless Enquiry Flow',
        caption: 'Git-backed /admin/ content portal and Netlify Forms distributor enquiry integration.',
        type: 'architecture',
        highlights: ['Zero-database content edits', 'Honeypot spam filtering', 'Automatic rebuilds on commit'],
      },
    ],
  },
  {
    slug: 'algovi',
    title: 'AlgoVi / AlgoVista',
    subtitle: 'Interactive step-by-step algorithm and NIST FIPS 46-3 DES encryption visualization platform.',
    classification: 'Independent Engineering',
    isClientWork: false,
    year: '2026',
    status: 'Completed · Python + React Rebuild',
    visualKind: 'algovi',
    overview:
      'An educational visualization platform covering Bubble Sort, Binary Search, and NIST FIPS 46-3 DES encryption. Originally prototyped in Python, Streamlit, and Plotly (algovi), then rebuilt as a zero-latency React 19 + TypeScript client-side application (algo-vi).',
    challenge:
      'Server-rerun Streamlit execution and static flowcharts introduced latency and made fine-grained step inspection difficult—especially when tracing DES’s 16 Feistel rounds and 8 S-Box lookups.',
    contribution:
      'Designed and engineered both the Python/Streamlit prototype and the full React 19 + TypeScript state-machine rebuild, including synchronized SVG flowcharts and automated test verification.',
    solution:
      'Modeled each algorithm as a deterministic step sequence rendered into synchronized SVG flowcharts, dual bar/card array visualizers, Low/Mid/High pointer indicators, and a 108-step DES cryptographic round inspector.',
    technology: ['Python', 'Streamlit', 'Plotly', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    verifiedResults: [
      '57 automated Vitest unit and integration tests passing in the React rebuild (algo-vi).',
      'Verified against the standard NIST DES test vector (0123456789ABCDEF / 133457799BBCDFF1 → 85E813540F0AB405).',
      '12-stage synchronized SVG flowchart for Bubble Sort and 108-step trace engine for DES.',
    ],
    scopeNote: 'Independent engineering project exploring deterministic algorithm visualization.',
    links: [
      { label: 'Python Prototype (algovi)', url: 'https://github.com/bytesofbec/algovi', kind: 'repo' },
      { label: 'React Rebuild (algo-vi)', url: 'https://github.com/bytesofbec/algo-vi', kind: 'repo' },
    ],
    screenshots: [
      {
        title: 'Synchronized Algorithm & Flowchart Workspace',
        caption: 'Dual bar/card array visualizer paired with a 12-stage SVG execution flowchart.',
        type: 'interface',
        highlights: ['Bubble Sort step tracing', 'Binary Search L/M/H pointers', 'Zero-latency playback'],
      },
      {
        title: 'DES 16-Round Feistel & S-Box Inspector',
        caption: 'Bit-level trace across 108 steps with 16-round matrix and 8 S-Box lookup inspection.',
        type: 'workflow',
        highlights: ['NIST FIPS 46-3 compliant', '16-round subkey schedule', 'Interactive S-Box matrix'],
      },
    ],
  },
  {
    slug: 'hsr-workshop-registration',
    title: 'HSR Workshop Registration',
    subtitle: 'Responsive masterclass landing page and Firebase Firestore registration portal.',
    classification: 'Technical Assessment',
    isClientWork: false,
    year: '2026',
    status: 'Live Deployed',
    visualKind: 'hsr',
    overview:
      'An internship assessment web application built for HSR Hi-Tech Solutions’ Full-Stack Web Development & Cloud Integration Masterclass 2026, combining a high-impact event landing page with a cloud-backed registration system.',
    challenge:
      'Delivering reliable form validation, duplicate-email prevention, and immediate out-of-the-box testability even when Firebase environment credentials are not yet configured.',
    contribution:
      'Built the complete React 19 + Vite frontend, Firebase Cloud Firestore integration, RFC 5322 email & phone validation, demo storage fallback, and downloadable registration ticket generator.',
    solution:
      'Paired a glassmorphic dark-mode UI featuring a live countdown timer and Day 1/Day 2 agenda tabs with Firestore serverTimestamp() persistence, duplicate-email checks, unique reference IDs (HSR-2026-xxxxx), and a local fallback mode.',
    technology: ['React 19', 'Firebase', 'Cloud Firestore', 'Vite', 'Lucide React', 'CSS'],
    verifiedResults: [
      'Deployed live at hsr-workshop-registration.vercel.app.',
      'Real-time Firestore duplicate-email guard with serverTimestamp() persistence.',
      'Automatic local fallback storage ensures full testability without external API keys.',
    ],
    scopeNote: 'Technical internship assessment build for HSR Hi-Tech Solutions.',
    links: [
      { label: 'Live Demo', url: 'https://hsr-workshop-registration.vercel.app', kind: 'live' },
      { label: 'GitHub Repository', url: 'https://github.com/bytesofbec/hsr-workshop-registration', kind: 'repo' },
    ],
    screenshots: [
      {
        title: 'Event Landing & Tabbed Agenda',
        caption: 'Live countdown timer, Day 1 / Day 2 schedule switcher, speaker cards, and FAQ accordion.',
        type: 'interface',
        highlights: ['Real-time countdown', 'Day 1 / Day 2 agenda tabs', 'Speaker & trainer profiles'],
      },
      {
        title: 'Validated Registration & Ticket Generator',
        caption: 'RFC 5322 validation, 500-char counter, Firestore persistence, and downloadable pass summary.',
        type: 'workflow',
        highlights: ['Anti-duplicate email check', 'Reference ID generation', 'Downloadable ticket'],
      },
    ],
  },
  {
    slug: 'campusconnect',
    title: 'CampusConnect',
    subtitle: 'Full-stack college event & workshop management system with bcrypt auth and RBAC.',
    classification: 'Academic Build',
    isClientWork: false,
    year: '2026',
    status: 'Completed Academic Build',
    visualKind: 'campus',
    overview:
      'A full-stack AngularJS 1.8.x and Node.js/Express application built for engineering colleges to manage campus symposiums, hackathons, workshops, seat capacity limits, attendance tracking, and student passes.',
    challenge:
      'Replacing fragmented spreadsheets and manual rosters that caused duplicate registrations, overbooked venues, identity spoofing, and zero self-service visibility for students.',
    contribution:
      'Architected the AngularJS 1.8.2 frontend, Node.js/Express REST API, bcryptjs authentication, express-session HttpOnly cookie management, RBAC middleware, and persistent JSON storage layer.',
    solution:
      'Enforced server-side session-derived identity (preventing client-side spoofing), salted bcryptjs password hashing, strict Student vs. Administrator route separation, and real-time capacity enforcement.',
    technology: ['AngularJS 1.8', 'Node.js', 'Express.js', 'bcryptjs', 'express-session', 'RBAC'],
    verifiedResults: [
      '20 documented test cases (TC-01 through TC-20) verified in the repository report.',
      'HttpOnly, SameSite=Lax session cookies and salted bcryptjs (cost factor 10) password hashing.',
      'Strict Student vs. Admin RBAC separation with ownership-filtered pass retrieval.',
    ],
    scopeNote: 'Academic full-stack engineering project with complete PROJECT_REPORT.md and VIVA.md documentation.',
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/bytesofbec/campusconnect', kind: 'repo' },
    ],
    screenshots: [
      {
        title: 'Executive Dashboard & Visual Analytics',
        caption: 'KPI counters, capacity vs. registration charts, and categorized campus events catalog.',
        type: 'interface',
        highlights: ['Capacity progress bars', 'Category filtering', 'Real-time seat limits'],
      },
      {
        title: 'Session-Based RBAC Architecture',
        caption: 'Server-derived student identity, HttpOnly cookies, and isolated Admin governance panel.',
        type: 'architecture',
        highlights: ['bcryptjs cost-10 hashing', '401/403 route protection', 'Student pass isolation'],
      },
    ],
  },
  {
    slug: 'bhumap',
    title: 'BhuMap',
    subtitle: 'Smart India Hackathon 2026 (ID: 26018) initiative for AI/OCR/GIS land-record digitization.',
    classification: 'Scoped Hackathon Concept',
    isClientWork: false,
    year: '2026',
    status: 'SIH 2026 Scoped Architecture',
    visualKind: 'bhumap',
    overview:
      'Associated with Smart India Hackathon 2026 (Project ID: 26018), BhuMap explores combining optical character recognition (OCR), document intelligence, and GIS mapping to digitize legacy land records into structured, spatially searchable records.',
    challenge:
      'Scanned land records frequently contain noisy paper artifacts, complex tabular layouts, and parcel identifiers that are slow to digitize manually and difficult to link accurately to geospatial boundaries.',
    contribution:
      'Conducted problem-statement analysis for SIH 2026 (ID: 26018) and defined the modular AI/OCR/GIS pipeline architecture separating automated extraction from human-in-the-loop verification.',
    solution:
      'Scoped a four-stage architecture: document preprocessing, OCR field extraction, a human verification interface for low-confidence fields, and GIS parcel attribute linking.',
    technology: ['OCR', 'Computer Vision', 'GIS', 'Python', 'Document Processing'],
    verifiedResults: [
      'Completed: SIH 2026 Problem Statement 26018 analysis and modular pipeline specification.',
      'Planned: Production OCR extraction across heterogeneous scanned land documents.',
      'Planned: Human-in-the-loop review interface and interactive GIS parcel overlay.',
    ],
    scopeNote:
      'No public GitHub repository or live deployment is available yet. Scoped architecture is explicitly separated from planned implementation modules.',
    links: [],
    screenshots: [
      {
        title: 'Proposed AI / OCR / GIS Pipeline',
        caption: 'Modular dataflow from noisy scanned land records to verified geospatial parcel attributes.',
        type: 'architecture',
        highlights: ['Document preprocessing', 'OCR field extraction', 'Confidence-gated review'],
      },
      {
        title: 'Human-in-the-Loop & GIS Concept',
        caption: 'Planned verification workspace linking extracted tabular fields to spatial parcel boundaries.',
        type: 'workflow',
        highlights: ['Low-confidence flagging', 'Spatial parcel lookup', 'Audit-ready export'],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
