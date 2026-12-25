import { useEffect, useState } from 'react'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'
import '../styles/projects.css'

function ProjectImage({ source, name, index, onEnlarge }) {
  return (
    <button
      className="project-image-button"
      type="button"
      onClick={() => onEnlarge(source, `${name} project screenshot ${index + 1}`)}
      aria-label={`Enlarge ${name} project screenshot ${index + 1}`}
    >
      <img
        className="project-image"
        src={source}
        alt={`${name} project screenshot ${index + 1}`}
        loading="lazy"
        decoding="async"
      />
      <span className="project-enlarge-icon" aria-hidden="true">
        <Maximize2 size={16} strokeWidth={1.8} />
      </span>
    </button>
  )
}

function Projects() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    if (!activeImage) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveImage(null)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('gallery-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('gallery-open')
    }
  }, [activeImage])

  return (
    <section className="portfolio-section projects-section" id="projects">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 / Projects"
          title="Selected project work"
          description="A concise showcase of applications developed and contributed to."
        />

        <div className="projects-list">
          {projects.map((project, projectIndex) => (
            <article className={`project-entry ${projectIndex % 2 ? 'project-entry--reverse' : ''}`} key={project.name}>
              <div className="project-media">
                {project.screenshots.map((source, screenshotIndex) => (
                  <div className="project-image-frame" key={source}>
                    <ProjectImage
                      source={source}
                      name={project.name}
                      index={screenshotIndex}
                      onEnlarge={(imageSource, imageAlt) => setActiveImage({ source: imageSource, alt: imageAlt })}
                    />
                  </div>
                ))}
              </div>

              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-name">{project.name}</p>
                {project.teamNote && <p className="project-note">{project.teamNote}</p>}
                {project.syntheticDataNote && <p className="project-note">{project.syntheticDataNote}</p>}
                <p className="project-description">{project.description}</p>

                {project.features.length > 0 && (
                  <>
                    <p className="project-subheading">Key features</p>
                    <ul className="project-features">
                      {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </>
                )}

                <ul className="technology-list" aria-label="Technologies">
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>

                <div className="project-actions">
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live Demo <ArrowUpRight size={16} strokeWidth={1.8} />
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <span className="project-github-mark" aria-hidden="true">GH</span> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeImage && (
        <div className="project-lightbox" role="dialog" aria-modal="true" aria-label="Project screenshot">
          <button
            className="project-lightbox-close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close enlarged project image"
          >
            <X size={22} strokeWidth={1.8} />
          </button>
          <button
            className="project-lightbox-backdrop"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close enlarged project image"
          />
          <img className="project-lightbox-image" src={activeImage.source} alt={activeImage.alt} />
        </div>
      )}
    </section>
  )
}

export default Projects
