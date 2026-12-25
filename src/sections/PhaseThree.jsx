import {
  Code2,
  Cpu,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Languages,
  Layers3,
  MapPin,
  Wrench,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import {
  aboutDetails,
  education,
  languages,
  skillGroups,
  softSkills,
} from '../data/phaseThree'

const skillIcons = {
  code: Code2,
  globe: Globe2,
  cpu: Cpu,
  layers: Layers3,
  tools: Wrench,
}

function AboutSection() {
  return (
    <section className="portfolio-section about-section" id="about">
      <div className="section-shell">
        <SectionHeading eyebrow="01 / About" title="A developing engineer, grounded in practical learning." />
        <div className="about-layout">
          <div className="about-copy">
            <p className="about-lead">
              I’m {aboutDetails.name}, an {aboutDetails.designation.toLowerCase()} currently in my {aboutDetails.currentYear.toLowerCase()}.
            </p>
            <p>{aboutDetails.objective}</p>
          </div>
          <dl className="about-details">
            <div>
              <dt>Degree</dt>
              <dd>{aboutDetails.degree}</dd>
            </div>
            <div>
              <dt>Institution</dt>
              <dd>{aboutDetails.college}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{aboutDetails.currentYear}</dd>
            </div>
            <div>
              <dt>Native place</dt>
              <dd>{aboutDetails.nativePlace}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="portfolio-section skills-section" id="skills">
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 / Skills"
          title="Technical foundation"
          description="Core skills are separated from tools and technologies used in project work."
        />
        <div className="skills-list">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon]
            return (
              <article className="skill-group" key={group.title}>
                <div className="skill-group-heading">
                  <span className="skill-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.6} /></span>
                  <div>
                    <p className="skill-type">{group.type}</p>
                    <h3>{group.title}</h3>
                  </div>
                </div>
                <ul className="skill-items">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="professional-details">
          <article>
            <div className="detail-heading">
              <HeartHandshake size={21} strokeWidth={1.6} aria-hidden="true" />
              <h3>Soft skills</h3>
            </div>
            <ul className="plain-list">
              {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
          <article>
            <div className="detail-heading">
              <Languages size={21} strokeWidth={1.6} aria-hidden="true" />
              <h3>Languages</h3>
            </div>
            <ul className="plain-list">
              {languages.map((language) => <li key={language}>{language}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="portfolio-section education-section" id="education">
      <div className="section-shell">
        <SectionHeading eyebrow="03 / Education" title="Academic journey" />
        <div className="education-timeline">
          {education.map((item, index) => (
            <article className="education-entry" key={`${item.level}-${item.duration}`}>
              <div className="timeline-marker" aria-hidden="true">
                {index === 0 ? <GraduationCap size={18} /> : <span />}
              </div>
              <div className="education-content">
                <p className="education-level">{item.level}</p>
                <h3>{item.degree || item.level}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-location"><MapPin size={14} aria-hidden="true" /> {item.location}</p>
                <div className="education-meta">
                  <span>{item.duration}</span>
                  <span>{item.resultLabel}: <strong>{item.result}</strong></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PhaseThree() {
  return (
    <>
      <AboutSection />
      <SkillsSection />
      <EducationSection />
    </>
  )
}

export default PhaseThree
