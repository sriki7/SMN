import { useCallback, useEffect, useRef, useState } from 'react'
import { guide } from '../data/content.js'
import { Lines, Reveal } from '../components/Fx.jsx'
import Figure from '../components/Figure.jsx'

export default function Asha() {
  const [text, setText] = useState('')
  const [full, setFull] = useState('')
  const [typing, setTyping] = useState(false)
  const [activeQ, setActiveQ] = useState(null)
  const timer = useRef(null)
  const started = useRef(false)
  const sec = useRef(null)

  const speak = useCallback((answer) => {
    clearInterval(timer.current)
    setFull(answer)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(answer)
      return
    }
    setText('')
    setTyping(true)
    let i = 0
    timer.current = setInterval(() => {
      i += 2
      setText(answer.slice(0, i))
      if (i >= answer.length) {
        clearInterval(timer.current)
        setTyping(false)
      }
    }, 16)
  }, [])

  /* greet once, the first time the section is properly on screen */
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true
          speak(guide.greeting)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    if (sec.current) io.observe(sec.current)
    return () => {
      io.disconnect()
      clearInterval(timer.current)
    }
  }, [speak])

  const ask = (q) => {
    setActiveQ(q.id)
    speak(q.a)
  }

  return (
    <section className="sec asha" id="asha" ref={sec} aria-labelledby="asha-title">
      <div className="wrap asha-grid">
        <Reveal className="asha-visual" y={40}>
          <Figure
            className={`asha-fig ${typing ? 'talking' : ''}`}
            who="woman"
            crop="waist"
            tone="sand"
            shape="sun"
            shapeTone="flame"
            alt="Asha, SMN Phoenix virtual hiring guide"
          />
        </Reveal>
        <div className="asha-panel">
          <p className="eyebrow">Ask Asha</p>
          <Lines
            id="asha-title"
            className="h2"
            lines={[
              <>
                Meet <em>Asha,</em>
              </>,
              'your hiring guide.',
            ]}
          />
          <p className="asha-role">{guide.role}</p>
          <div className="asha-bubble">
            <p aria-hidden="true">
              {text}
              {typing && <span className="caret" />}
            </p>
            <p className="sr-only" aria-live="polite">
              {full}
            </p>
          </div>
          <div className="asha-qs">
            {guide.questions.map((q) => (
              <button key={q.id} type="button" aria-pressed={activeQ === q.id} onClick={() => ask(q)}>
                {q.q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
