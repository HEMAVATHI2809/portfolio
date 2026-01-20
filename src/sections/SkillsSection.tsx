import { Section } from '../components/Section'
import { SkillCard } from '../components/SkillCard'
import { skillCategories } from '../data/skills'

export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Skills & Technologies"
      subtitle=""
    >
      <div className="grid gap-10">
        {skillCategories.map((cat) => (
          <div key={cat.title}>
            <h3 className="mb-4 text-lg font-semibold text-slate-950 dark:text-slate-100">
              {cat.title}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.skills.map((s) => (
                <SkillCard key={s.name} icon={s.icon} name={s.name} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

