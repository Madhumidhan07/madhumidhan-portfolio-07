import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { achievement, certifications, internship } from '../data/phaseFive'
import '../styles/phase-five.css'

function CertificatePreview({ preview, title, onClose }) {
  const isPdf = preview?.toLower?.().endsWith('.pdf')

  useEffect(() => {
    if (!preview) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('gallery-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('gallery-open')
    }
  }, [preview, onClose])

  if (!preview) return null

  return (
    <div className="certificate-modal" role="dialog" aria-modal="true" aria-label={`${title} certificate preview`}>
      <button className="certificate-modal-backdrop" type="button" onClick={onClose} aria-label="Close certificate preview" />
      <div className="certificate-modal-dialog">
        <button className="certificate-modal-close" type="button" onClick={onClose} aria-label="Close certificate preview">
          <X size={21} strokeWidth={1.8} />
        </button>
        {isPdf ? (
          <iframe className="certificate-pdf" src={preview} title={`${title} certificate`} />
        ) : (
          <img className="certificate-image-preview" src={preview} alt={`${title} certificate preview`} />
        )}
      </div>
    </div>
  )
}

function PhaseFive() {
  const [activeCertificate, setActiveCertificate] = useState(null)

  return (
    <div className="phase-five">
      <section className="portfolio-section experience-section" id="experience">
        <div className="section-shell">
          <SectionHeading
            eyebrow="05 / Experience"
            title="Internship"
            description="Formal experience in Python programming."
          />

          <div className="experience-timeline">
            <article className="experience-entry">
              <div className="experience-marker" aria-hidden="true" />
              <div className="experience-year">{internship.year}</div>
              <div className="experience-card">
                <p className="experience-domain">{internship.domain}</p>
                <h3>{internship.role}</h3>
                <p className="experience-organization">{internship.organization}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="portfolio-section certifications-section" id="certifications">
        <div className="section-shell">
          <SectionHeading
            eyebrow="06 / Credentials"
            title="Certifications"
            description="Professional and technical certifications."
          />

          <div className="certification-gallery">
            {certifications.map((certificate, index) => (
              <article className="certification-card" key={certificate.title}>
                <div className="certificate-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
                <div className="certificate-content">
                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">Issued by {certificate.issuer}</p>
                  {certificate.credential && <p className="certificate-credential">{certificate.credential}</p>}
                  {certificate.date && <p className="certificate-date">{certificate.date}</p>}
                  <div className="certificate-actions">
                    {certificate.preview && (
                      <button type="button" onClick={() => setActiveCertificate(certificate)}>
                        Preview certificate <ArrowUpRight size={15} strokeWidth={1.8} />
                      </button>
                    )}
                    {certificate.verificationUrl && (
                      <a href={certificate.verificationUrl} target="_blank" rel="noreferrer">
                        Verification <ExternalLink size={15} strokeWidth={1.8} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section achievements-section" id="achievements">
        <div className="section-shell achievement-layout">
          <SectionHeading eyebrow="07 / Recognition" title="Achievement" />
          <article className="achievement-feature">
            <div className="achievement-year">{achievement.year}</div>
            <div className="achievement-rule" aria-hidden="true" />
            <div className="achievement-content">
              <p className="achievement-kicker">Hackathon</p>
              <h3>{achievement.title}</h3>
              <p>{achievement.institution}</p>
            </div>
          </article>
        </div>
      </section>

      <CertificatePreview
        preview={activeCertificate?.preview}
        title={activeCertificate?.title}
        onClose={() => setActiveCertificate(null)}
      />
    </div>
  )
}

export default PhaseFive
