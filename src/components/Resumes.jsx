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
    previewFit: 'contain',
    viewLabel: 'View Cover Letter',
  },
]

function CoverLetterContent() {
  return (
    <div className="cover-letter-content">
      <p><strong>Dear Hiring Manager,</strong></p>
      <p>
        I am writing to express my interest in the Junior Software Developer position. I am currently a third-year Bachelor of Science in Information Technology student at Filamer Christian University in Roxas City, with working knowledge of Python, HTML5, CSS3, JavaScript, Django, Tailwind CSS, and MySQL.
      </p>
      <p>
        As part of our ITE 1,3 Computer Vision course, I developed Python-based projects involving face tracking and hand tracking using OpenCV and MediaPipe. I also developed an Inventory Management System using Python, HTML5, CSS3, JavaScript, and MySQL, which helped me gain practical experience in building web-based applications and managing data.
      </p>
      <p>
        In addition to my technical background, I have experience selling virtual items online and assisting in property promotions by communicating with potential buyers. These experiences helped me develop my communication, customer service, and problem-solving skills, as well as my ability to understand and respond to customers' needs.
      </p>
      <p>
        I am eager to apply my technical knowledge, continue learning, and gain hands-on experience while contributing to your development team. I would appreciate the opportunity to discuss how my skills and experiences align with your company's needs.
      </p>
      <p>Thank you for your time and consideration. I look forward to hearing from you.</p>
      <p>
        <strong>Sincerely,</strong><br />
        Adrian Julz Sian<br />
        Email: <a href="mailto:sianadrian5@gmail.com">sianadrian5@gmail.com</a><br />
        Contact Number: <a href="tel:09513422611">09513422611</a>
      </p>
    </div>
  )
}

function ResumeCard({ resume, showDetail }) {
  const file = publicAsset(resume.file)
  const preview = publicAsset(resume.preview)
  const viewLabel = resume.viewLabel || 'View Resume'

  function viewResume() {
    showDetail({
      title: resume.title,
      wide: true,
      content: resume.id === 'cover-letter'
        ? <CoverLetterContent />
        : <img className="resume-detail-image" src={preview} alt={`${resume.title} full-page preview`} />,
    })
  }

  return (
    <article className="card interactive resume-card">
      <button className="resume-preview" type="button" onClick={viewResume} aria-label={`View ${resume.title}`}>
        <img className={resume.previewFit === 'contain' ? 'resume-document-preview' : undefined} src={preview} alt="" loading="lazy" />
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
