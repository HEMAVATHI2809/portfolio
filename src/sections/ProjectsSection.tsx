import { Section } from '../components/Section'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle=""
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  )
}

