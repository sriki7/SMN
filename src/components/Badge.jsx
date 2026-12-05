import { useId } from 'react'

/** Slowly rotating circular text seal with the phoenix mark at its centre. */
export default function Badge({ text, logo, className = '' }) {
  const id = `ring-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <div className={`badge ${className}`} aria-hidden="true">
      <svg className="badge-ring" viewBox="0 0 200 200">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="464" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <img src={logo} alt="" />
    </div>
  )
}
