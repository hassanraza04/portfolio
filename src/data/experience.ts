/** Months are 'YYYY-MM'. An end of null means ongoing. */
export interface Span {
  label: string;
  start: string;
  end: string | null;
}

export interface Job {
  id: string;
  org: string;
  orgNote: string;
  where: string;
  roles: Span[];
  points: { text: string; href?: string; linkText?: string }[];
}

export const jobs: Job[] = [
  {
    id: 'qlub',
    org: 'Qlub',
    orgNote: 'Restaurant payments',
    where: 'Remote, from New York',
    roles: [
      { label: 'Business Finance Intern', start: '2026-10', end: null },
      { label: 'Sales Operations Intern', start: '2026-09', end: '2026-10' },
    ],
    points: [
      { text: 'Reconcile payment margins for APAC markets across BigQuery, Tableau and the finance models, auditing the SQL behind each number.' },
      { text: 'Track budget against actuals and margin targets with country leads for weekly leadership reporting.' },
      { text: 'Built the US sales team a field app on my own.', href: 'work/qlub-field/', linkText: 'Qlub Field' },
      { text: 'Started on US sales, building restaurant lead pipelines and cleaning up CRM data.' },
    ],
  },
  {
    id: 'seez',
    org: 'Seez',
    orgNote: 'Automotive data, Dubai',
    where: 'Remote',
    roles: [{ label: 'Data Engineering Intern', start: '2025-12', end: '2026-03' }],
    points: [
      { text: 'Merged four web-scraped source tables into one automotive dataset of about 10 million records.' },
      { text: 'Wrote SQL pipelines to standardise vehicle attributes that every source spelled differently.' },
      { text: 'Set up repeatable preprocessing to fill in missing and invalid values as new data arrived.' },
    ],
  },
  {
    id: 'mercor',
    org: 'Mercor',
    orgNote: 'Talent marketplace',
    where: 'Remote',
    roles: [{ label: 'Quality Assurance Analyst', start: '2025-07', end: '2026-07' }],
    points: [
      { text: 'First point of contact for 20+ project leads, handling up to 500 onboarding, platform and process questions a week.' },
      { text: 'Reviewed 20,000+ candidate profiles and approved 10,000+, keeping a near-100% review-confidence score.' },
      { text: 'Traced problems in SQL-backed workflows, filed engineering tickets, raised bottlenecks in stand-ups and checked fixes after each release.' },
    ],
  },
  {
    id: 'nyuad',
    org: 'NYU Abu Dhabi, eBRAIN Lab',
    orgNote: 'Research',
    where: 'Abu Dhabi',
    roles: [{ label: 'Machine Learning Researcher', start: '2025-02', end: '2026-07' }],
    points: [
      { text: 'Researched energy-efficient spiking neural networks for continual learning.', href: '#research', linkText: 'ENCL' },
      { text: 'Ran controlled experiments comparing local learning rules and sub-network freezing on accuracy, memory, power and training time.' },
      { text: 'Co-authored a manuscript submitted to IJCNN 2026, reporting up to a 2× speed-up.' },
    ],
  },
];

export const study: Span[] = [
  { label: 'Abu Dhabi', start: '2024-08', end: '2025-12' },
  { label: 'Paris', start: '2026-01', end: '2026-05' },
  { label: 'New York', start: '2026-08', end: null },
];

export const campus = [
  { org: 'NYU Gallatin', role: 'IT Student Assistant', when: 'Sep 2026 – now', where: 'New York' },
  { org: 'NYU', role: 'Student Partner, Student Faculty Partner Program', when: 'Sep 2026 – now', where: 'New York' },
  {
    org: 'NYU Abu Dhabi',
    role: 'Class Year Experience Weyak Facilitator',
    when: 'Jul – Dec 2025',
    where: 'Abu Dhabi',
    note: 'Supported 15 first-years through their move to NYU Abu Dhabi and helped deliver the Marhaba and First-Year Experience programmes for 400+ students.',
  },
  {
    org: 'National Science Bowl Pakistan',
    role: 'Volunteer',
    when: 'Oct 2024 – now',
    where: 'Pakistan',
    note: 'Moderate qualifiers and regionals, write questions, train volunteers, and keep a 500+ school outreach database covering 2,500+ participants.',
  },
];

export const earlier = {
  org: 'interns.pk',
  role: 'Web Development Intern',
  when: 'Aug – Sep 2022',
  note: 'Built five front-end projects, including a portfolio site and a COVID-19 symptom checker.',
};

export const education = [
  {
    school: 'New York University',
    detail: 'BS Computer Science, minor in Applied Mathematics',
    when: '2024 – 2028',
    extra: 'GPA 3.91 / 4.00. Studied at NYU Abu Dhabi, NYU Paris and NYU in New York.',
    courses: [
      'Data Structures',
      'Algorithms',
      'Discrete Mathematics',
      'Computer Systems Organization',
      'Computer Networking',
      'Database Design and Implementation',
      'Agile Software Development and DevOps',
      'Linear Algebra',
      'Probability and Statistics',
      'Applied Data Science',
      'Principles of Data Science',
      'Science of Complexity',
    ],
  },
  {
    school: 'Cedar College, Karachi',
    detail: 'A Levels in Mathematics, Further Mathematics, Physics, Economics and Computer Science',
    when: '2022 – 2024',
    extra: 'Third in Pakistan for Best Across Four Cambridge International A Levels (2024).',
  },
  {
    school: 'The Cedar School, Karachi',
    detail: 'Cambridge IGCSEs',
    when: '2019 – 2022',
    extra:
      'First in Pakistan for Best Across Eight Cambridge IGCSEs, and the highest mark in Sindh and Balochistan for ICT (2022).',
  },
];

/** Month index from Aug 2024 (0) to Dec 2026 (28). */
export const RANGE = { start: '2024-08', end: '2026-12' };
export function monthIndex(m: string): number {
  const [y, mo] = m.split('-').map(Number);
  const [sy, sm] = RANGE.start.split('-').map(Number);
  return (y - sy) * 12 + (mo - sm);
}
export const MONTHS = monthIndex(RANGE.end) + 1;
