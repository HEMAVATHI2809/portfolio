export type Project = {
  title: string
  description: string
  tech: string[]
  image: string
  githubUrl: string
  demoUrl: string
}

export const projects: Project[] = [
  {
    title: 'Online Appointment Scheduler',
    description: 'A full-stack online appointment scheduling system with user and admin dashboards, appointment , appointment booking and cancellation, authentication, and centralized schedule management.',
    tech: ['React', 'Node.js', 'Express.js','MongoDB'],
    image: '/project-2.svg',
    githubUrl: 'https://github.com/HEMAVATHI2809/Online-Appointment-Scheduler',
    demoUrl: 'https://your-demo-link.example',
  },
  {
    title: 'E-Waste Facility Locator',
    description: 'Built an e-waste management platform with facility mapping, pickup scheduling, and environmental impact tracking and developed secured role-based dashboards.',
    tech: ['HTML', 'CSS', 'PHP', 'MySQL','JavaScript','Bootstrap','Leaflet API'],
    image: '/project-1.svg',
    githubUrl: 'https://github.com//space-notes',
    demoUrl: 'https://your-demo-link.example',
  },
  {
    title: 'Enhanced ToDo App',
    description: 'Developed an enhanced full-stack To-Do application with user authentication (login/signup), a personalized dashboard, and automatic task prioritization into high, medium, and low categories for efficient task management',
    tech: ['MongoDB', 'Express.js', 'Node.js','React.js'],
    image: '/project-3.svg',
    githubUrl: 'https://github.com/HEMAVATHI2809/Enhanced-ToDo-App',
    demoUrl: 'https://your-demo-link.example',
  },
  {
    title: 'Personalized CGPA calculator',
    description: 'A personalized CGPA Calculator that allows students to compute semester GPA and cumulative CGPA using customizable grading scales and credit structures.',
    tech: ['React.js', 'MongoDB', 'Express.js', 'Node.js'],
    image: '/project-4.svg',
    githubUrl: 'https://github.com/HEMAVATHI2809/cgpa_calculator',
    demoUrl: 'https://your-demo-link.example',
  }
]

