import cvData from '../data/cv.json'

type ExperienceItem = {
  title: string
  company: string
  period: string
  summary: string
}

type ContactInfo = {
  email?: string
  phone?: string
  location?: string
}

export type CvSchema = {
  name: string
  title: string
  summary: string
  contact: ContactInfo
  experience: ExperienceItem[]
  projects: Array<{ name: string; tech?: string; summary?: string }>
  skills: string[]
}

export default class CvModel {
  private data: CvSchema

  constructor(data: any) {
    this.data = data as CvSchema
  }

  getName() {
    return this.data.name || 'Nombre no definido'
  }

  getTitle() {
    return this.data.title || 'Desarrollador'
  }

  getSummary() {
    return this.data.summary || 'Resumen no disponible'
  }

  getContact() {
    return this.data.contact || {}
  }

  getExperience() {
    return this.data.experience || []
  }

  getProjects() {
    return this.data.projects || []
  }

  getSkills() {
    return this.data.skills || []
  }
}

export const cvModel = new CvModel(cvData)
