export interface Experience {
  title: string
  employer: string
  dates: string
  responsibilities: string[]
}

// Add entries after verifying them against Jeffrey’s approved résumé.
export const experience: Experience[] = []
export const education: string[] = []
export const certifications: string[] = []
export const technicalSkills: string[] = []

export const publicProfile = {
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim(),
  linkedIn: import.meta.env.VITE_LINKEDIN_URL?.trim(),
  resume: import.meta.env.VITE_RESUME_URL?.trim(),
  remote: import.meta.env.VITE_OPEN_TO_REMOTE === 'true',
}
