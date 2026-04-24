import './Skills.css'
import Reveal from './Reveal'

const groups = [
  {
    label: 'Markup & Style',
    items: [
      { name: 'HTML', pct: 95 },
      { name: 'CSS', pct: 93 },
      { name: 'JavaScript', pct: 68 },
      { name: 'jQuery', pct: 82 },
    ],
  },
  {
    label: 'Publishing',
    items: [
      { name: '반응형 웹', pct: 90 },
      { name: '크로스브라우징', pct: 90 },
      { name: '웹 표준 / 접근성', pct: 88 },
      { name: 'GSAP', pct: 60 },
    ],
  },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <Reveal><p className="section-label">Skills</p></Reveal>
        <Reveal delay={100}><h2 className="section-title">기술 스택</h2></Reveal>
        <div className="skills__groups">
          {groups.map(({ label, items }, gi) => (
            <Reveal key={label} delay={gi * 100}>
              <div>
                <p className="skills__group-label">{label}</p>
                <ul className="skills__list">
                  {items.map(({ name, pct }) => (
                    <li key={name} className="skill-item">
                      <span className="skill-item__name">{name}</span>
                      <div className="skill-item__bar-wrap">
                        <div className="skill-item__bar" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="skill-item__pct">{pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
