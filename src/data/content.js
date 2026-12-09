// ─── SMN Pheonix Talent Sourcing LLP — all site content in one place ───
// Source: company brochure + profile documents. Edit here to update the site.

export const company = {
  name: 'SMN Pheonix Talent Sourcing LLP',
  tagline: 'Building People… Empowering Businesses',
  subTagline: 'Your Strategic HR Partner for End-to-End Workforce Solutions across India',
  llp: 'ACP-4314',
  gst: '29AFQFS6473J1Z0',
  website: 'www.smnpheonixtalent.com',
  email: 'connect@smnpheonixtalent.com',
  phones: ['+91 94825 77702', '+91 97400 77707'],
  offices: [
    {
      key: 'registered',
      name: 'Registered Office',
      tag: 'Head Office',
      city: 'Afzalpur, Kalaburagi',
      address: '# 1/37, Havalaga, Afzalpur, Kalaburagi, Karnataka – 585 301',
      mapsQuery: '17.112694,76.380737', // exact pin supplied by the company
      mapsUrl: 'https://maps.google.com/?q=17.112694,76.380737',
    },
    {
      key: 'corporate',
      name: 'Corporate Office',
      city: 'Bengaluru',
      address:
        '# 09, Khata No. 271/34/09, Madanayakanahalli, Totadaguddada Halli, Dasanapura Hobli, Bengaluru, Karnataka – 560 073',
      mapsQuery: 'Madanayakanahalli, Totadaguddada Halli, Dasanapura Hobli, Bengaluru, Karnataka 560073',
    },
  ],
  partnersText:
    'We have strategic tie-ups with experienced civil, electrical, mechanical, and industrial contractors, enabling us to provide comprehensive workforce and project support services across sectors. This allows our clients to benefit from integrated manpower and operational solutions under a single trusted partner.',
  socials: [
    { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/share/1CDWacA4NK/' },
    { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/smnpheonixtalent' },
    { key: 'whatsapp', label: 'WhatsApp channel', url: 'https://whatsapp.com/channel/0029Vb9aFPr8vd1HfIOkwZ0p' },
    { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/smn-pheonix-talent-sourcing' },
    { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@SMNPheonixTalent' },
  ],
  leadership: [
    { name: 'Shrishail M Natikar', role: 'Managing Director' },
    { name: 'Shivakumar M Natikar', role: 'Promoter' },
  ],
}

export const industries = [
  'Healthcare & Life Sciences',
  'Technology & IT',
  'Industrial & Manufacturing',
  'Infrastructure & Logistics',
  'Financial Services',
  'Public Sector & Social',
  'Consumer & Retail',
]

export const services = [
  {
    num: '01',
    icon: 'users',
    title: 'Permanent Staffing',
    text: 'Executive search, leadership hiring, campus hiring and bulk recruitment — blue collar to senior management, across all industries.',
  },
  {
    num: '02',
    icon: 'clock',
    title: 'Contract Staffing',
    text: 'Payroll, temporary, project and seasonal staffing with third-party payroll management — a flexible workforce for dynamic needs.',
  },
  {
    num: '03',
    icon: 'building',
    title: 'Outsourcing',
    text: 'Facility management, office administration, back-office operations, data entry, customer and technical support — end to end.',
  },
  {
    num: '04',
    icon: 'pen',
    title: 'HR Consulting',
    text: 'Organization structure, HR policy, performance management, compensation design, KPI design and HR audit for growing businesses.',
  },
  {
    num: '05',
    icon: 'grad',
    title: 'Training & Development',
    text: 'Soft skills, leadership, sales, customer service, communication, behavioural training, corporate etiquette and team building.',
  },
  {
    num: '06',
    icon: 'shield',
    title: 'Security Services',
    text: 'Trained and disciplined security personnel for industries, factories, offices and commercial establishments.',
    points: ['Security Guards', 'Security Officers', 'CCTV Operators', 'Shift In-Charges', 'Supervisors', 'Gate Guards', 'Patrolling Guards'],
    note: 'Services are provided in accordance with applicable statutory and safety requirements.',
  },
]

/** Customers named by the company, with the logos they supplied. */
export const customers = [
  { key: 'renuka', name: 'Shree Renuka Sugars' },
  { key: 'globe', name: 'Globe Civil Projects Ltd.' },
  { key: 'bilagi', name: 'Bilagi Sugar Mill Limited' },
  { key: 'balaji', name: 'Balaji Sugars' },
  { key: 'kpr', name: 'KPR Mill Limited' },
]

export const spectrum = [
  'Payroll Management',
  'Compliance · PF / ESI / PT / CLRA / POSH',
  'Recruitment Process Outsourcing',
  'Background Verification',
  'Executive Search · CXO Hiring',
  'HR Legal Documentation',
  'HRMS Implementation',
  'Labour Licence Assistance & Audit',
]

export const verticals = [
  {
    title: 'Healthcare Staffing',
    text: 'Doctors, nurses, lab technicians, radiographers, pharmacists, OT technicians.',
    em: "Key differentiator — leadership's diagnostics expertise",
  },
  {
    title: 'IT Staffing',
    text: 'Software engineers, AI engineers, cybersecurity, cloud, data science, SAP & ERP specialists for tech companies and GCCs.',
    em: 'Tech & GCC hiring',
  },
  {
    title: 'Manufacturing Staffing',
    text: 'Machine operators, quality engineers, production, maintenance, stores and purchase roles across industrial and FMCG sectors.',
    em: 'Industrial & FMCG',
  },
  {
    title: 'Government Projects',
    text: 'Data entry operators, health workers, district coordinators, project managers and survey teams for public-sector mandates.',
    em: 'Public sector',
  },
  {
    title: 'Campus Recruitment',
    text: 'Structured hiring programs across engineering, MBA, ITI, diploma, nursing and paramedical colleges.',
    em: 'Early talent',
  },
  {
    title: 'International Recruitment',
    text: 'Middle East, Africa, Singapore, Malaysia — global placement services, subject to licensing requirements.',
    em: 'Global reach',
  },
]

export const techStack = [
  {
    title: 'Applicant Tracking System',
    text: 'Streamlined candidate pipeline from sourcing to onboarding — full visibility at every stage.',
  },
  {
    title: 'AI Resume Screening',
    text: 'Faster, bias-reduced shortlisting that significantly cuts hiring turnaround time.',
  },
  {
    title: 'HRMS & Payroll Software',
    text: 'Integrated attendance, leave, payroll and employee self-service — all statutory modules included.',
  },
  {
    title: 'Biometric Attendance',
    text: 'Real-time workforce tracking for deployed staff — instant field and site visibility.',
  },
  {
    title: 'Recruitment Analytics',
    text: 'Data-driven dashboards on hiring TAT, source effectiveness and cost-per-hire.',
  },
  {
    title: 'Client Portal & Mobile App',
    text: '24/7 self-service access with paperless onboarding, e-signatures and digital documents.',
  },
]

export const guide = {
  name: 'Asha',
  role: 'Virtual Hiring Guide · SMN Pheonix',
  greeting:
    "Namaste! I'm Asha, your virtual hiring guide at SMN Pheonix. Ask me anything — or tap a question below and I'll walk you through how we build teams.",
  questions: [
    {
      id: 'what',
      q: 'What does SMN Pheonix do?',
      gesture: 'wave',
      a: "We're a full-spectrum HR partner — permanent & contract staffing, outsourcing, security services, payroll, compliance, HR consulting and training. Whether you need one leader or a thousand deployed workers, we handle the complete employee lifecycle.",
    },
    {
      id: 'industries',
      q: 'Which industries do you serve?',
      a: 'Seven industries: Healthcare & Life Sciences, Technology & IT, Industrial & Manufacturing, Infrastructure & Logistics, Financial Services, Public Sector & Social, and Consumer & Retail — with dedicated practice areas in healthcare, IT, manufacturing, government projects, campus and international recruitment.',
    },
    {
      id: 'why',
      q: 'Why choose SMN Pheonix?',
      a: "Technology from Day 1 — ATS-driven pipelines, AI resume screening, HRMS & payroll software, biometric attendance and analytics dashboards — plus full statutory compliance (PF, ESI, PT, CLRA, POSH) and leadership with deep healthcare, diagnostics and industrial expertise.",
    },
    {
      id: 'start',
      q: 'How do we get started?',
      a: "Easy — write to connect@smnpheonixtalent.com or call +91 94825 77702 / +91 97400 77707. Tell us your roles, volumes and timelines, and we'll take it from understanding to deployment. Let's build your team, together!",
    },
  ],
}

export const aboutText =
  "SMN Pheonix Talent Sourcing LLP is a full-spectrum HR partner — from one CXO hire to a thousand deployed workers. We connect the right talent with the right opportunities, with speed, precision and full statutory compliance. Let's build your team, together!"

export const verticalCards = [
  {
    num: '01',
    cat: 'Key Vertical',
    title: 'Healthcare Staffing',
    text: "Doctors, nurses, lab technicians, radiographers, pharmacists, OT technicians — powered by leadership's deep diagnostics expertise.",
  },
  {
    num: '02',
    cat: 'Tech & GCC',
    title: 'IT & Technology',
    text: 'Software engineers, AI, cybersecurity, cloud, data science, SAP & ERP specialists for tech companies and GCCs.',
  },
  {
    num: '03',
    cat: 'Industrial & FMCG',
    title: 'Manufacturing',
    text: 'Machine operators, quality engineers, production, maintenance, stores and purchase roles across industrial and FMCG sectors.',
  },
]

export const processSteps = [
  {
    title: 'Understand',
    text: 'We study your roles, volumes, compliance obligations and timelines — SME or large corporation.',
  },
  {
    title: 'Source & Screen',
    text: 'ATS-driven sourcing with AI resume screening across our sector talent networks.',
  },
  {
    title: 'Deploy',
    text: 'Interview coordination, documentation, onboarding — with full statutory compliance handled.',
  },
  {
    title: 'Support',
    text: 'Payroll, attendance, portals and analytics keep your operations running without interruption.',
  },
]
