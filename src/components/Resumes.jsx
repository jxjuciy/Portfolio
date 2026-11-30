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
  {
    id: 'developer-guide-superjump',
    title: 'Developer Guide: SuperJump',
    description: 'A visual setup and controls reference for the SuperJump platform game.',
    preview: 'resumes/developer-guide-superjump.png',
    file: 'resumes/developer-guide-superjump.pdf',
    viewLabel: 'View Developer Guide',
  },
]

function DeveloperGuideText() {
  return (
    <details className="document-text-details">
      <summary>Read or copy the text version</summary>
      <div className="document-text-content">
        <h3>Developer Guide: SuperJump</h3>
        <h4>Purpose</h4>
        <p>Standard operating procedure for setting up, running, and using the SuperJump 2D platform game with webcam-based face and hand gesture controls.</p>

        <h4>Requirements</h4>
        <ul>
          <li>A computer running Windows</li>
          <li>Python 3.11 installed</li>
          <li>Webcam or built-in laptop camera</li>
          <li>Internet connection for downloading tracking models on first run</li>
          <li>Project files (main.py, hand_ar.py, background.png, requirements.txt, and run_windows.bat)</li>
        </ul>

        <h4>Procedure</h4>
        <ol>
          <li>Install Python 3.11 and ensure the Python Launcher (py) is available.</li>
          <li>Open the SuperJump project folder.</li>
          <li>Double-click the Windows launcher to automatically set up the environment and install the required libraries: <code>run_windows.bat</code>.</li>
          <li>Allow camera access when Windows asks for permission.</li>
          <li>Wait for the face and hand tracking models to download during the first launch. An internet connection is required.</li>
          <li>Keep your head straight and mouth closed during the startup calibration.</li>
          <li>Start playing using facial movements, hand gestures, or keyboard controls.</li>
        </ol>

        <h4>Webcam Controls</h4>
        <ul>
          <li>Tilt head left: Move left</li>
          <li>Tilt head right: Move right</li>
          <li>Open mouth: Jump</li>
          <li>Keep mouth open longer: Jump higher</li>
          <li>Make a fist: Punch</li>
        </ul>

        <h4>Keyboard Controls</h4>
        <ul>
          <li>Left/Right or A/D: Move</li>
          <li>Space, W, or Up: Jump</li>
          <li>F or J: Punch</li>
          <li>C: Recalibrate face controls</li>
          <li>P: Pause</li>
          <li>R: Restart</li>
          <li>Esc: Quit</li>
        </ul>

        <h4>Project Files</h4>
        <ul>
          <li><code>main.py</code>: Starts the game.</li>
          <li><code>hand_ar.py</code>: Contains the game mechanics, webcam tracking, and controls.</li>
          <li><code>background.png</code>: Game background.</li>
          <li><code>requirements.txt</code>: Lists the required Python libraries.</li>
          <li><code>run_windows.bat</code>: Automatically sets up and launches the game.</li>
        </ul>

        <h4>Troubleshooting</h4>
        <ul>
          <li><strong>Camera not detected:</strong> Check camera permissions and close other applications using the webcam.</li>
          <li><strong>Face controls not responding correctly:</strong> Press C to recalibrate.</li>
          <li><strong>Tracking models fail to download:</strong> Check your internet connection and restart the game.</li>
          <li><strong>Missing libraries:</strong> Run <code>run_windows.bat</code> again.</li>
          <li><strong>Background not appearing:</strong> Make sure <code>background.png</code> is in the correct project folder.</li>
          <li><strong>No webcam available:</strong> Use the keyboard controls instead.</li>
        </ul>
      </div>
    </details>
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
      {resume.id === 'developer-guide-superjump' && <DeveloperGuideText />}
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
