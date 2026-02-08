import { Section } from '../components/Section'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/projects'

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle=""
    >
      <div className="grid auto-rows-fr grid-cols-1 gap-8 sm:grid-cols-2">
        {projects.map((p, index) => (
          <Reveal key={p.title} delay={80 * index}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

