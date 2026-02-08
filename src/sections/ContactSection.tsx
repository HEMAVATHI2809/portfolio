import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { ContactItem } from '../components/ContactItem'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact Me"
      subtitle="Let’s build something great. Reach out through any platform below."
    >
      <div className="mx-auto max-w-3xl">
        <div className="grid gap-4">
          <Reveal delay={40}>
            <ContactItem icon={<FiMail strokeWidth={2.6} size={20} />} label="Email" value="hemavathisubramaniam09@gmail.com" href="mailto:hemavathisubramaniam09@gmail.com" />
          </Reveal>
          <Reveal delay={80}>
            <ContactItem icon={<FiPhone strokeWidth={2.6} size={20} />} label="Phone" value="+91 8838780659" href="tel:+918838780659" />
          </Reveal>
          <Reveal delay={120}>
            <ContactItem icon={<FiGithub strokeWidth={2.6} size={20} />} label="GitHub" value="github.com/HEMAVATHI2809" href="https://github.com/HEMAVATHI2809" />
          </Reveal>
          <Reveal delay={160}>
            <ContactItem
              icon={<FiLinkedin strokeWidth={2.6} size={20} />}
              label="LinkedIn"
              value="linkedin.com/in/hemavathi-ks-085"
              href="https://www.linkedin.com/in/hemavathi-ks-085"
            />
          </Reveal>
          <Reveal delay={200}>
            <ContactItem icon={<SiLeetcode size={20} />} label="LeetCode" value="leetcode.com/HemavathiKS" href="https://leetcode.com/HemavathiKS" />
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

