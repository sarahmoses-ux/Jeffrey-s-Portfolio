export interface Experience {
  title: string
  employer: string
  dates: string
  responsibilities: string[]
}

export const experience: Experience[] = [
  {
    title: 'AI Product Manager', employer: 'Immigify', dates: 'Sep 2025 – Present',
    responsibilities: ['Designed and deployed AI-assisted workflows for client onboarding and built content systems for marketing and client communications.', 'Trained Sales, Operations, and Customer Success teams on ChatGPT, Zapier, and Notion AI.'],
  },
  {
    title: 'Project Manager', employer: 'Asepsis Edmond', dates: '2023 – 2025',
    responsibilities: ['Planned facility and construction cleaning contracts, coordinating schedules, vendors, and subcontractors.', 'Developed proposals, managed competitive bids, and presented project plans to clients.'],
  },
  {
    title: 'Freelance Construction Project Manager', employer: 'Prudente Architects', dates: '2021 – 2023',
    responsibilities: ['Oversaw budgets, design execution, and material specifications for residential and commercial projects.', 'Coordinated architects, engineers, and contractors around design requirements and regulatory compliance.'],
  },
  {
    title: 'Staffing Manager', employer: 'Randstad USA', dates: '2019 – 2021',
    responsibilities: ['Managed recruitment, onboarding, and workforce development across client portfolios.', 'Mentored junior recruiters and streamlined staffing workflows.'],
  },
  {
    title: 'Sales Associate', employer: 'IBC Bank', dates: '2018 – 2019',
    responsibilities: ['Promoted financial products to retail customers and built ongoing client relationships.'],
  },
  {
    title: 'Digital Marketing Executive / Product Manager', employer: 'IBI Holdings Limited', dates: '2017 – 2018',
    responsibilities: ['Managed product lifecycles, digital campaigns, and UI/UX oversight for client projects.', 'Led client presentations, business development, and creative direction across campaigns.'],
  },
  {
    title: 'Project Intern', employer: 'Google Digital Skills for Africa', dates: '2016 – 2017',
    responsibilities: ['Coordinated logistics and delivery for regional digital marketing workshops and youth training seminars.'],
  },
  {
    title: 'Product Manager & Graphic Designer', employer: 'Mind Capital', dates: '2015 – 2016',
    responsibilities: ['Managed product launches, creative design, and agile timelines across development, design, and marketing teams.'],
  },
]

export const education = ['Bachelor of Technology (BTech), Architecture · Abubakar Tafawa Balewa University · 2010 – 2017']
export const certifications: string[] = []
export const technicalSkills = [
  'Project management · Microsoft Project, Asana, Jira',
  'AI and automation · ChatGPT, Zapier, Notion AI',
  'Design · AutoCAD, SketchUp, Adobe Photoshop',
  'Web · WordPress',
]

export const publicProfile = {
  email: import.meta.env?.VITE_CONTACT_EMAIL?.trim(),
  linkedIn: import.meta.env?.VITE_LINKEDIN_URL?.trim() || 'https://www.linkedin.com/in/jeffrey-azuatalam/',
  resume: import.meta.env?.VITE_RESUME_URL?.trim() || '/resume.pdf',
  remote: import.meta.env?.VITE_OPEN_TO_REMOTE === 'true',
}
