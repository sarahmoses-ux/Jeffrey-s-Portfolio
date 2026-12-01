/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_LINKEDIN_URL?: string
}

interface ImportMetaEnv {
  readonly VITE_RESUME_URL?: string
  readonly VITE_OPEN_TO_REMOTE?: string
}

declare const __PUBLISHED_PROJECTS__: import('./projects').Project[]
