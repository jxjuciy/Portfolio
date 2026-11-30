import { Download, Eye, FileText } from 'lucide-react'
import { publicAsset, Reveal, SectionHeading } from './Shared.jsx'

const resumes = [
  {
    id: 'designed-resume',
    title: 'Designed Resume',
    description: 'A polished resume with color, layout, and profile photo.',
    file: 'resumes/designed-resume.pdf',
  },
  {
    id: 'plain-text-resume',
    title: 'Plain-text Resume',
    description: 'A clean, text-focused version of the resume.',
    file: 'resumes/plain-text-resume.pdf',
  },
]

function ResumeCard({ resume }) {
  const file = publicAsset(resume.file)

  return (
    <article className="card interactive resume-card">
      <div className="resume-card-heading">
        <span className="tile-icon"><FileText size={23} aria-hidden="true" /></span>
        <div className="resume-card-copy">
          <h3>{resume.title}</h3>
          <p>{resume.description}</p>
        </div>
      </div>
      <div className="resume-actions">
        <a className="button button-small" href={file} target="_blank" rel="noopener noreferrer">
          <Eye size={16} aria-hidden="true" /> View Resume
        </a>
        <a className="button button-primary button-small" href={file} download={`${resume.id}.pdf`}>
          <Download size={16} aria-hidden="true" /> Download PDF
        </a>
      </div>
    </article>
  )
}

export function Resumes() {
  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <Reveal>
        <SectionHeading id="resume-title" icon={FileText} label="Career Documents">My Resume</SectionHeading>
        <div className="resume-grid">
          {resumes.map((resume) => <ResumeCard key={resume.id} resume={resume} />)}
        </div>
      </Reveal>
    </section>
  )
}
