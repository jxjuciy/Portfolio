import { useEffect, useRef } from 'react'
import { Database, X } from 'lucide-react'

export function publicAsset(path) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}

export function SectionHeading({ id, icon: Icon, label, children, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><Icon size={15} aria-hidden="true" /> {label}</p>
      <h2 id={id}>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export function SectionContent({ children, className }) {
  return <div className={className}>{children}</div>
}

export function BrandIcon({ icon, size = 20 }) {
  if (!icon) return <Database size={size} aria-hidden="true" />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

export function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

export function Modal({ detail, onClose }) {
  const dialog = useRef(null)
  const isOpen = Boolean(detail)

  useEffect(() => {
    if (isOpen && !dialog.current.open) dialog.current.showModal()
    if (!isOpen && dialog.current.open) dialog.current.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialog}
      className={`modal${detail?.wide ? ' modal-wide' : ''}`}
      aria-labelledby="modal-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      {detail && (
        <div className="modal-panel">
          <button className="icon-button modal-close" type="button" aria-label="Close dialog" onClick={onClose} autoFocus>
            <X size={22} aria-hidden="true" />
          </button>
          <h2 id="modal-title">{detail.title}</h2>
          {detail.content}
        </div>
      )}
    </dialog>
  )
}
