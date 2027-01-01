export type CvTag = 'leadership' | 'operations' | 'risk' | 'product' | 'customer' | 'digital' | 'engineering' | 'data' | 'cloud'

export type Experience = {
  id: string; role: string; organization: string; dates: string; location: string;
  summary: string; impacts: string[]; technicalNotes: string; tags: CvTag[]; current?: boolean;
}
export type Project = {
  id: string; name: string; line: string; audience: string; stack: string[]; links: { label: string; href: string }[];
  tags: CvTag[]; status: 'Live' | 'In progress'
}
export type Note = { id: string; date: string; title: string; summary: string; tags: CvTag[] }
export type JournalEntry = { id: string; date: string; title: string; excerpt: string; tags: CvTag[] }

export const cvData = {
  person: {
    name: 'Martin Owino',
    headline: 'Technologist & Operations Leader',
    roleHeadline: 'I keep complex financial operations moving — and understand the code underneath.',
    summary: 'I lead bank operations, diagnose broken customer journeys, and bring enough software and cloud fluency to speak with engineering without guessing. My edge is translating frontline reality into safer controls, clearer product decisions, and more reliable digital experiences — with a practical view of where AI can help banking and where human judgment must remain in control.',
    location: 'Nairobi, Kenya',
    availability: 'Open to EMEA · Fintech Operations · Product Operations · Digital Banking',
    email: 'martinodongo821@gmail.com',
    phone: '+254 797 782 614',
    linkedin: 'https://www.linkedin.com/in/martin-owino-o/',
    github: 'https://github.com/Martin-bot-man',
    portrait: '/new-passport.jpeg',
  },
  proofDeck: [
    {label:'TEAM SCALE',value:'300 people',detail:'Recruited, trained, and deployed across remote Kenya.'},
    {label:'RETENTION',value:'Zero attrition',detail:'Maintained a 300-person field team through high-pressure operating conditions.'},
    {label:'LIVE BUILD',value:'Gather',detail:'A custom-print studio built, launched, and live at beautifulgathertoday.store.'},
    {label:'CONTROL EDGE',value:'AML / KYC',detail:'Daily vault, reconciliation, approval, audit, and regulatory discipline.'},
  ],
  experience: [
    {
      id:'head-teller', role:'Acting Head Teller', organization:'I&M Bank Ltd', dates:'Aug 2026 — Present',
      location:'Kenya', current:true,
      summary:'Leading branch tellering operations where cash governance, regulatory controls, customer escalation, and team accuracy meet every day.',
      impacts:['Spearheaded daily vault balances, liquid cash reserves, and end-of-day reconciliation under Central Bank and institutional standards.','Authorized high-value cash transactions, managed vault limits, and resolved complex counter escalations.','Supervised and mentored frontline tellers to maintain operational accuracy, speed, and branch performance.'],
      technicalNotes:'Operational systems: teller workflow, vault controls, approval limits, reconciliation, AML/KYC checks, internal audit protocols.',
      tags:['leadership','operations','risk','customer'],
    },
    {
      id:'operations-officer', role:'Operations Officer', organization:'I&M Bank Ltd', dates:'Jan 2025 — Present',
      location:'Kenya',
      summary:'Owning customer crises and branch-level friction, then turning recurring patterns into actionable feedback for product and sales teams.',
      impacts:['Intercepted routine retail and corporate transactions to uncover hidden business pain points and cross-selling opportunities.','Took direct ownership of broken journeys, account failures, and service crises, untangling back-office bottlenecks to protect retention.','Oversee high-stakes cash management, compliance audits, and branch verification protocols.','Translate daily branch patterns of product friction and user behavior into product and corporate sales feedback.'],
      technicalNotes:'Customer journey diagnosis, back-office escalation, digital adoption feedback, CRM-style records, branch verification, risk governance.',
      tags:['operations','risk','product','customer','digital'],
    },
    {
      id:'field-leader', role:'PMS Field Team Leader', organization:'African Population and Health Research Center', dates:'Jun — Jul 2023',
      location:'Turkana, West-Pokot & Trans-Nzoia, Kenya',
      summary:'Scaled and led a 300-person multidisciplinary team across remote, resource-constrained environments.',
      impacts:['Recruited, trained, and deployed 300 professionals across geographically split teams.','Maintained zero attrition and flawless data protocols by stepping into real-time operational bottlenecks.','Managed complex stakeholder friction and kept field work moving under high-pressure conditions.'],
      technicalNotes:'Team scaling, field operations, stakeholder coordination, data protocol enforcement, real-time bottleneck resolution.',
      tags:['leadership','operations','data'],
    },
    {
      id:'field-interviewer', role:'Health Facility Field Interviewer', organization:'African Population and Health Research Center', dates:'May — Jun 2023',
      location:'Kenya',
      summary:'Collected sensitive clinical data with ethical consent, accurate digital capture, and strict quality controls.',
      impacts:['Administered structured clinical tools, facility audits, and healthcare provider interviews.','Screened eligible participants and documented voluntary informed consent under IRB guidelines.','Used CAPI, SurveyCTO, and REDCap to capture, verify, and upload accurate facility-level data with minimal error.'],
      technicalNotes:'CAPI · SurveyCTO · REDCap · IRB consent · confidential records · digital data quality control.',
      tags:['operations','data','customer'],
    },
    {
      id:'contact-agent', role:'Contact Center Agent', organization:'CCI Global', dates:'Sep 2022 — Feb 2023',
      location:'Kenya',
      summary:'Resolved high-volume customer inquiries across CRM and knowledge-base systems under strict QA metrics.',
      impacts:['Managed inbound and outbound inquiries with first-contact resolution and escalation discipline.','Navigated CRM platforms and internal knowledge bases to resolve issues and maintain accurate interaction records.','Partnered with team leads to highlight recurring bottlenecks and refine support workflows.'],
      technicalNotes:'CRM navigation · knowledge bases · QA metrics · interaction logging · first-contact resolution.',
      tags:['customer','operations','product'],
    },
  ] as Experience[],
  projects: [
    {
      id:'gather', name:'Gather', line:'Live custom-print studio for personalised photo books and gifts.',
      audience:'Customers who want personal photo products made simple.', stack:['Web','Product design','Software development'],
      links:[{label:'Live store',href:'https://beautifulgathertoday.store'},{label:'GitHub',href:'https://github.com/Martin-bot-man'}],
      tags:['engineering','product','digital'], status:'Live',
    },
    {
      id:'branch-diagnostic', name:'Branch Journey Diagnostic', line:'A practical operating lens for finding where customer friction becomes a control or back-office failure.',
      audience:'Operations, product, and digital banking teams.', stack:['Journey mapping','Root-cause analysis','Ops feedback'],
      links:[{label:'View experience',href:'#experience'}], tags:['operations','product','customer','digital'], status:'In progress',
    },
  ] as Project[],
  notes: [
    {id:'n1',date:'From the field',title:'Zero attrition was not luck',summary:'The 300-person team stayed because we removed bottlenecks quickly, kept protocols clear, and stayed close to the work. That is what scaling looked like on the ground.',tags:['leadership','operations']},
    {id:'n2',date:'At the counter',title:'AML/KYC and customer experience are the same conversation',summary:'A control only works if the frontline team and customer understand the next safe step. I have seen good controls fail when the process was unclear.',tags:['risk','customer','operations']},
    {id:'n3',date:'What I shipped',title:'Gather taught me to finish a product, not just build one',summary:'The live store forced me to connect customer intent, product scope, code, launch, and the reality of a real customer-facing product.',tags:['engineering','product','digital']},
    {id:'n4',date:'AI in banking',title:'AI is useful when it improves a decision, not when it only sounds intelligent',summary:'In banking, the best AI use cases are narrow: explain a customer issue, detect unusual activity, summarize an interaction, or route a case. Every high-risk outcome still needs auditability, human escalation, data protection, and a clear reason for the decision.',tags:['risk','product','customer','engineering','digital']},
  ] as Note[],
  journal: [
    {
      id:'journal-1', date:'2027-01-01', title:'The advantage of understanding both the counter and the code',
      excerpt:'A useful operating mindset: understand the customer journey, trace the control, and know which part of the system can realistically change.',
      tags:['operations','product','engineering'],
    },
    {
      id:'journal-2', date:'2026-12-28', title:'What zero attrition taught me about team scale',
      excerpt:'A 300-person remote team stayed together when I removed bottlenecks quickly, kept protocols clear, and stayed close to the work.',
      tags:['leadership','operations','data'],
    },
    {
      id:'journal-3', date:'2026-12-20', title:'Controls should protect the customer, not confuse them',
      excerpt:'AML/KYC is strongest when the next safe step is clear to both the frontline team and the customer.',
      tags:['risk','customer','operations'],
    },
    {
      id:'journal-4', date:'2026-12-12', title:'A live product changes how you think about software',
      excerpt:'Launching Gather made the gap between an idea, customer intent, code, and real-world delivery impossible to ignore.',
      tags:['engineering','product','digital'],
    },
    {
      id:'journal-5', date:'2027-01-01', title:'AI in banking and fintech: useful where controls, data, and human judgment meet',
      excerpt:'AI can improve customer support, fraud triage, document review, personalisation, and operational summaries. It becomes dangerous when a bank treats confidence as accuracy. The useful model is AI-assisted, human-accountable: explain the reason, preserve an audit trail, protect customer data, and escalate uncertain or high-risk cases to a person.',
      tags:['risk','product','customer','engineering','digital'],
    },
  ] as JournalEntry[],
  competencies: {
    'Leadership & Operations':['Team supervision','Mentoring','Remote team scaling','Stakeholder management','Process improvement'],
    'Product & Systems':['Journey diagnosis','Customer recovery','Commercial discovery','Digital adoption','Frontline intelligence'],
    'Engineering & Data':['Software development','Cloud infrastructure','CAPI / SurveyCTO / REDCap','CRM navigation','Data quality control'],
  },
  education:[
    {dates:'2024 — 2025',name:'Software Engineering Bootcamp',org:'African Leadership Experience'},
    {dates:'2017 — 2021',name:'BSc Biotechnology & Microbiology',org:'University of Nairobi'},
    {dates:'2022 — 2023',name:'Leadership Certification',org:'Harvard Business School Online'},
  ],
  certifications:['Certified Software Development Professional','LFS151: Introduction to Cloud Infrastructure','Kubernetes (K8s)','Professional Foundations'],
  tags:['leadership','operations','risk','product','customer','digital','engineering','data','cloud'] as CvTag[],
}

export const tagLabels: Record<CvTag,string> = {
  leadership:'Leadership',operations:'Operations',risk:'Risk & controls',product:'Product',customer:'Customer',
  digital:'Digital banking',engineering:'Engineering',data:'Data',cloud:'Cloud',
}
