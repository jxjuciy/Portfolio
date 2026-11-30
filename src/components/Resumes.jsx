import { Download, Eye, FileText } from 'lucide-react'
import { publicAsset, SectionContent, SectionHeading } from './Shared.jsx'

const resumes = [
  {
    id: 'designed-resume',
    title: 'Designed Resume',
    description: 'A polished resume with color, layout, and profile photo.',
    preview: 'resumes/designed-resume.png',
    file: 'resumes/designed-resume.pdf',
  },
  {
    id: 'plain-text-resume',
    title: 'Plain-text Resume',
    description: 'A clean, text-focused version of the resume.',
    preview: 'resumes/plain-text-resume.png',
    file: 'resumes/plain-text-resume.pdf',
  },
  {
    id: 'cover-letter',
    title: 'Cover Letter',
    description: 'A cover letter for a Junior Software Developer position.',
    preview: 'resumes/cover-letter.png',
    file: 'resumes/cover-letter.pdf',
    viewLabel: 'View Cover Letter',
  },
]

function ResumeCard({ resume, showDetail }) {
  const file = publicAsset(resume.file)
  const preview = publicAsset(resume.preview)
  const viewLabel = resume.viewLabel || 'View Resume'

  function viewResume() {
    showDetail({
      title: resume.title,
      wide: true,
      content: <img className="resume-detail-image" src={preview} alt={`${resume.title} full-page preview`} />,
    })
  }

  return (
    <article className="card interactive resume-card">
      <button className="resume-preview" type="button" onClick={viewResume} aria-label={`View ${resume.title}`}>
        <img src={preview} alt="" loading="lazy" />
      </button>
      <div className="resume-card-body">
        <div className="resume-card-heading">
          <span className="tile-icon"><FileText size={23} aria-hidden="true" /></span>
          <div className="resume-card-copy">
            <h3>{resume.title}</h3>
            <p>{resume.description}</p>
          </div>
        </div>
        <div className="resume-actions">
          <button className="button button-small" type="button" onClick={viewResume}>
            <Eye size={16} aria-hidden="true" /> {viewLabel}
          </button>
          <a className="button button-primary button-small" href={file} download={`${resume.id}.pdf`}>
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
        </div>
      </div>
    </article>
  )
}

export function Resumes({ showDetail }) {
  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <SectionContent>
        <SectionHeading id="resume-title" icon={FileText} label="Career Documents">Documentation Sample</SectionHeading>
        <div className="resume-grid">
          {resumes.map((resume) => <ResumeCard key={resume.id} resume={resume} showDetail={showDetail} />)}
        </div>
      </SectionContent>
    </section>
  )
}
