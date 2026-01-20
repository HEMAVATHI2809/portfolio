import { Section } from '../components/Section'

export function AboutSection() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle=""
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/30">
          <h3 className="text-lg font-semibold"></h3>
          <p className="mt-3 text-slate-800 dark:text-slate-300">
          I am a Computer Science student with a strong foundation in software development, data structures, and modern web technologies. I am passionate about building efficient, scalable, and user-focused solutions by combining solid engineering principles with clean design practices. My academic background has equipped me with problem-solving skills, analytical thinking, and the ability to quickly adapt to new technologies.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/30">
          <h3 className="text-lg font-semibold"></h3>
          <p className="mt-3 text-slate-800 dark:text-slate-300">
          Driven by curiosity and a commitment to continuous learning, I actively work on personal and academic projects that strengthen both my technical and collaborative skills.
          </p>
        </div>
      </div>
    </Section>
  )
}

