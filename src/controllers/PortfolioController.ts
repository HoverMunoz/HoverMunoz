import { cvModel } from '../models/CvModel'

export const getHeroData = () => ({
  name: cvModel.getName(),
  title: cvModel.getTitle(),
  summary: cvModel.getSummary()
})

export const getSummary = () => cvModel.getSummary()
export const getContactData = () => cvModel.getContact()
export const getExperienceData = () => cvModel.getExperience()
export const getProjectsData = () => cvModel.getProjects()
export const getSkillsData = () => cvModel.getSkills()
