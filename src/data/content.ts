import type { SceneName } from '../components/HospitalScene'
import type { ServiceArtName } from '../components/ServiceArt'

// All site content lives here. Edit this file to update the page.

export const contact = {
  email: 'svaarush@gmail.com',
  profile: 'Sakthivel-Vellaidurai-Profile.pdf',
  linkedin: 'https://www.linkedin.com/in/sakthivel-vellaidurai-87b73b172',
}

export const stats = [
  { value: '834', label: 'hospital beds across four projects', short: 'beds' },
  { value: '10.6 lakh', label: 'sq ft of healthcare space', short: 'sq ft' },
  { value: '~15 yrs', label: 'in construction and quality', short: 'experience' },
  { value: 'IIT Delhi', label: 'certified in project management', short: 'certified' },
]

export const services: { title: string; art: ServiceArtName; text: string }[] = [
  { title: 'Pre-construction and tendering', art: 'tender', text: 'BOQ validation, contractor pre-qualification, pre-bid meetings, bid evaluation, and rate and terms negotiation.' },
  { title: 'Design coordination', art: 'design', text: 'Architectural, structural and MEP drawings reviewed together, with site queries resolved between consultants.' },
  { title: 'Project management', art: 'plan', text: 'Baseline tracking, recovery plans, long-lead items, a live risk register, and weekly and monthly progress reports.' },
  { title: 'Quality and safety', art: 'quality', text: 'Method statements, inspections, material approvals, NCR closure and site audits, led by an ISO 9001:2015 Lead Auditor.' },
  { title: 'Cost control', art: 'cost', text: 'Contractor bills checked and certified, change orders negotiated, and value-engineering options put forward.' },
  { title: 'Commissioning and handover', art: 'handover', text: 'MEP testing, snag closure, authority approvals and complete close-out documents.' },
]

export const stages = [
  { name: 'Pre-bid', text: 'Scope, specifications and commercial terms are made clear with contractors and vendors.', get: ['Validated BOQ', 'Pre-qualified contractors', 'Evaluated bids and negotiated rates'] },
  { name: 'Design', text: 'Architectural, structural and MEP drawings are reviewed together with the consultants.', get: ['Chaired design review meetings', 'Technical clarifications for site', 'Value-engineering options'] },
  { name: 'Construction', text: 'Progress is tracked against the baseline, with site quality and safety checked throughout.', get: ['Weekly and monthly reports', 'A live risk register', 'Certified contractor bills'] },
  { name: 'Commissioning', text: 'MEP systems are tested and commissioned, and open items are followed to closure.', get: ['MEP testing oversight', 'Snags closed', 'Authority approvals followed up'] },
  { name: 'Handover', text: 'The project is closed out properly, with the paperwork complete.', get: ['Close-out documents', 'Final bills reviewed', 'Lessons learned recorded'] },
]

export interface Project {
  scene: SceneName
  name: string
  beds: number
  area: string
  value: string
  client: string
  dates: string
  tag: string
  summary: string
  /** Extra facts shown only in the pop-up. */
  more: [string, string][]
  role: string
  duties: string[]
}

const pmc = {
  role: 'What the PMC role covers',
  duties: [
    'Delivery from pre-bid through design, construction, commissioning and close-out',
    'BOQ validation, tendering, pre-qualification and contractor bill certification',
    'Architectural, structural and MEP drawing review, and coordination between disciplines',
    'Progress tracking against the baseline, recovery plans and long-lead items',
    'Site quality control, inspections, NCR closure and safety audits',
    'MEP testing and commissioning, snag closure and authority approvals',
  ],
}

export const projects: Project[] = [
  { scene: 'towers', name: 'Multi Speciality Hospital, Salem', beds: 380, area: '4.85 lakh sq ft', value: '₹260 Cr', client: 'SVC and Kauvery', dates: 'Since Feb 2025', tag: 'Ongoing', summary: 'The largest of the four: a 380-bed multi-speciality hospital, now under way in Salem.', more: [['Role', 'Project Manager (PMC), Shanmugam Associates']], ...pmc },
  { scene: 'desert', name: 'Al Suwaiq Hospital, Oman', beds: 215, area: '3.3 lakh sq ft', value: 'OMR 45M (₹900 Cr)', client: 'IHG / Ministry of Health, Oman', dates: '2020 – 2022', tag: 'QA/QC Manager', summary: 'A 215-bed hospital in Oman, where Sakthivel led the quality department for civil and MEP works.', more: [['Consultants', 'Mott MacDonald and INSHA'], ['Role', 'QA/QC Manager, Al Tasnim Enterprises']], role: 'What Sakthivel handled', duties: ['Led the quality department in line with the company QMS and client requirements', 'Prepared the project quality plan, method statements and ITPs for client approval', 'Managed work and material inspection requests and material submittals', 'Ran weekly quality reviews with root-cause analysis and corrective actions', 'Conducted internal audits and supported external QMS audits', 'Trained the workforce before new activities to avoid rework'] },
  { scene: 'family', name: 'Mother & Child Care Hospital, Trichy', beds: 205, area: '2 lakh sq ft', value: '₹110 Cr', client: 'Kauvery Group', dates: 'May 2022 – Apr 2024', tag: 'Completed', summary: 'A 205-bed mother and child care hospital in Trichy for the Kauvery Group, now completed.', more: [['Role', 'Project Manager (PMC), Shanmugam Associates']], ...pmc },
  { scene: 'glass', name: 'Oncology Block, Trichy', beds: 34, area: '23,000 sq ft', value: '₹33 Cr', client: 'Kauvery Group', dates: 'Jan 2024 – Apr 2025', tag: 'Completed', summary: 'A compact 34-bed oncology block in Trichy, also for the Kauvery Group and now completed.', more: [['Role', 'Project Manager (PMC), Shanmugam Associates']], ...pmc },
]

export const jobs = [
  {
    years: '2022 – Present', role: 'Project Manager (PMC)', company: 'Shanmugam Associates, Trichy and Chennai',
    points: [
      'Leads multi-speciality hospital projects from pre-bid through design, construction, commissioning and close-out.',
      'Leads a multidisciplinary team of engineers, supervisors and safety officers.',
      'Chairs design review meetings with architects, structural and MEP consultants.',
      'Carries lessons learned from each close-out into later projects.',
    ],
  },
  {
    years: '2020 – 2022', role: 'QA/QC Manager, Civil and MEP', company: 'Al Tasnim Enterprises LLC, Muscat, Oman',
    points: [
      'Led the quality department on the 215-bed Al Suwaiq Hospital.',
      'Prepared the project quality plan, method statements and inspection and test plans.',
      'Ran weekly quality reviews with root-cause analysis and corrective actions.',
      'Conducted internal audits and trained the workforce to avoid rework.',
    ],
  },
  {
    years: '2015 – 2020', role: 'Quality Inspector to Senior QA/QC Engineer', company: 'Al Tasnim Enterprises LLC, Muscat, Oman',
    points: [
      'Schlumberger office and warehouse building, Marmul (2017–20).',
      '40 accommodation blocks for PDO, Nimr (2015–17).',
      'Inspected civil, finishing and MEP works, and followed NCRs through to closure.',
    ],
  },
  {
    years: '2009 – 2011', role: 'Construction Supervisor', company: 'Sobha Ltd',
    points: ['Food court at the Infosys campus, Hyderabad.', 'Supervised daily site work, subcontractors and material deliveries.'],
  },
]

// A question stays hidden until it has an answer.
export const questions = [
  { q: 'What kinds of hospitals has Sakthivel worked on?', a: 'Multi-speciality, mother and child, and oncology, from a 34-bed block to a 380-bed hospital. Three are in Tamil Nadu and one is in Oman.' },
  { q: 'Which stages of a project are covered?', a: 'All of them: pre-bid, design, construction, commissioning and handover. That includes tendering, drawing review, site quality, bill certification and close-out documents.' },
  { q: 'Are MEP services included, or only civil works?', a: 'Both. MEP drawings are reviewed together with the architectural and structural ones, and MEP testing and commissioning is overseen through to snag closure.' },
  { q: 'How will I know how the project is going?', a: 'Through weekly and monthly reports covering progress, cost, quality, safety, risks and pending issues, along with regular review meetings.' },
  { q: 'How is quality checked on site?', a: 'With approved materials, method statements, inspections and audits. Any non-conformance is followed through to closure. Sakthivel is a certified ISO 9001:2015 Lead Auditor.' },
  // For Sakthivel to answer:
  { q: 'Can you join a project that has already started?', a: '' },
  { q: 'Do you take projects outside Tamil Nadu?', a: '' },
  { q: 'How do your fees work?', a: '' },
  { q: 'How soon can you start?', a: '' },
]

export const facts = [
  { title: 'Certifications', items: ['Certificate Programme in Project Management, IIT Delhi, 2025', 'ISO 9001:2015 Lead Auditor, 2018'] },
  { title: 'Education', items: ['B.Tech Civil Engineering, SRM University, 2014', 'Diploma in Civil Engineering, DOTE Chennai, 2009'] },
  { title: 'Software', items: ['Aconex, Intelex, MS Project, AutoCAD, SketchUp, MS Office'] },
  { title: 'Languages', items: ['Tamil and English. Speaks Hindi, Malayalam and some Arabic.'] },
]
