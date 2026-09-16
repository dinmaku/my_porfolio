import projectOne from '../assets/images/project_1.png'
import projectTwo from '../assets/images/project_2.png'
import projectThree from '../assets/images/project_3.png'

export const projects = [
  { id: 'DE-001', name: 'REDCARPET', title: 'Wedding Services', type: 'EVENT BOOKING PLATFORM', role: 'FULL-STACK DEVELOPMENT', stack: 'Vue / Laravel / PostgreSQL', technologies: ['Vue.js', 'Laravel', 'PostgreSQL'], image: projectOne, description: 'A full-featured event booking platform with user authentication, supplier viewing, and booking tracking.', modules: 'AUTHENTICATION / SUPPLIER VIEW / BOOK TRACKING' },
  { id: 'DE-002', name: 'EVENTS PLANNER', title: 'Events Information Management System', type: 'MANAGEMENT CONSOLE', role: 'FULL-STACK DEVELOPMENT', stack: 'Vue / Python / PostgreSQL', technologies: ['Vue.js', 'Python', 'PostgreSQL'], image: projectTwo, description: 'A management console for staff and administrators to manage event bookings, customer data, and schedules.', modules: 'BOOKING MANAGEMENT / CUSTOMER DATA / SCHEDULING' },
  { id: 'DE-003', name: 'APPTHRITIS', title: 'Appthritis UI/UX', type: 'MOBILE APPLICATION PROTOTYPE', role: 'UI/UX DESIGN', stack: 'Figma / Illustrator / Photoshop', technologies: ['Figma', 'Illustrator', 'Photoshop'], image: projectThree, description: 'A high-level mobile application prototype exploring osteoarthritis prevention for older adults.', modules: 'PROTOTYPING / INTERACTION DESIGN / VISUAL SYSTEM' },
]

export const capabilityGroups = [
  { label: 'FRONTEND', items: ['Vue.js', 'JavaScript', 'HTML', 'CSS'] },
  { label: 'BACKEND', items: ['Python', 'Laravel'] },
  { label: 'DATA', items: ['PostgreSQL'] },
  { label: 'SYSTEMS & DESIGN', items: ['Git', 'GitHub', 'Figma', 'Illustrator', 'Photoshop'] },
]

export const experience = [
  { year: '—', role: 'EXPERIENCE RECORD PENDING', description: 'TODO: Add verified employment, internship, or field experience details here.' },
]

export const contactChannels = {
  email: 'deanmark.belano@gmail.com',
  github: 'https://github.com/dinmaku',
  linkedin: 'https://www.linkedin.com/in/dean-mark-belano-2a9672387/',
}
