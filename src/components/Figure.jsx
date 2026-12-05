import consultant from '../assets/consultant.webp'
import manPortrait from '../assets/man-portrait.webp'

/* Crop presets for the two brochure cut-outs.
   h   = rendered image height as % of the frame
   top = headroom above the head as % of the frame
   cx  = horizontal position of the face centre inside the image (%) */
const PEOPLE = {
  woman: { src: consultant, cx: 51, crops: { full: [92, 8], waist: [178, 9], bust: [280, 10] } },
  man: { src: manPortrait, cx: 42, crops: { waist: [90, 10], bust: [158, 10] } },
}

/** A person cut-out composed on a flat colour field with an optional shape behind them. */
export default function Figure({ who = 'woman', crop = 'waist', tone = 'sand', shape, shapeTone = 'flame', alt = '', className = '', children }) {
  const p = PEOPLE[who]
  const [h, top] = p.crops[crop]
  return (
    <div className={`fig tone-${tone} ${className}`}>
      {shape && <span className={`fig-shape shape-${shape} fill-${shapeTone}`} aria-hidden="true" />}
      <img
        className="fig-person"
        src={p.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ '--h': `${h}%`, '--top': `${top}%`, '--cx': `${p.cx}%` }}
      />
      {children}
    </div>
  )
}
