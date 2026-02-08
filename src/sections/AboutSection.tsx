import { Section } from '../components/Section'
import { Reveal } from '../components/Reveal'

export function AboutSection() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle=""
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal delay={40}>
          <div className="group rounded-2xl border border-slate-200/90 bg-white/75 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-350 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-slate-950/30">
            <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-100"></h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-300">
            I am a Computer Science student with a strong foundation in software development, data structures, and modern web technologies. I am passionate about building efficient, scalable, and user-focused solutions by combining solid engineering principles with clean design practices. My academic background has equipped me with problem-solving skills, analytical thinking, and the ability to quickly adapt to new technologies.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="group rounded-2xl border border-slate-200/90 bg-white/75 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-transform duration-350 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-slate-950/30">
            <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-100"></h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-300">
            Driven by curiosity and a commitment to continuous learning, I actively work on personal and academic projects that strengthen both my technical and collaborative skills.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

