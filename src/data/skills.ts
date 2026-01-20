export type Skill = {
  name: string
  icon: string
}

export type SkillCategory = {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'C', icon: 'C' },
      { name: 'Java', icon: 'JV' },
      { name: 'JavaScript', icon: 'JS' },
    ],
  },
  {
    title: 'Frontend Technologies',
    skills: [
      { name: 'React', icon: '⚛' },
      { name: 'HTML', icon: 'H' },
      { name: 'CSS', icon: 'C' },
    ],
  },
  {
    title: 'Backend / Databases',
    skills: [
      { name: 'Node.js', icon: 'ND' },
      { name: 'Express', icon: 'EX' },
      { name: 'MongoDB', icon: 'MG' },
      
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub', icon: 'GH' },
      { name: 'Postman', icon: 'PT' },
      { name: 'Figma', icon: 'FG' },
      { name: 'VS Code', icon: 'VC' },
    ],
  },
]

