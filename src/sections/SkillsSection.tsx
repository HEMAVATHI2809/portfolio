import { Section } from '../components/Section'
import { SkillCard } from '../components/SkillCard'
import { Reveal } from '../components/Reveal'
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
              {cat.skills.map((s, index) => (
                <Reveal key={s.name} delay={60 * index}>
                  <SkillCard icon={s.icon} name={s.name} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

