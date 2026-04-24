import './About.css'
import Reveal from './Reveal'

const info = [
  { label: '이름', value: '정세현' },
  { label: '직무', value: 'Web Publisher' },
  { label: '이메일', value: 'AfreSH@AfreSH.page' },
  { label: '연락처', value: '010-4106-7529' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <Reveal><p className="section-label">About</p></Reveal>
        <Reveal delay={100}><h2 className="section-title">소개</h2></Reveal>
        <div className="about__grid">
          <Reveal delay={150}>
            <div className="about__text">
              <p>
                HTML, CSS, JavaScript를 기반으로 웹 표준과 크로스브라우징을 준수한
                퍼블리싱 작업을 해왔습니다. GSAP을 활용한 동적 모션 구현과
                반응형 웹 제작에 강점을 가지고 있습니다.
              </p>
              <p>
                퍼블리셔로 쌓은 마크업 감각과 UI에 대한 이해를 바탕으로,
                현재는 React를 학습하며 컴포넌트 기반 개발로 영역을 넓혀가고 있습니다.
              </p>
              <p>
                단순히 화면을 구현하는 것을 넘어, 사용자 경험을 고려하며
                동작하는 인터페이스를 만드는 프론트엔드 개발자를 목표로 하고 있습니다.
              </p>
            </div>
          </Reveal>
          <Reveal delay={250}>
            <ul className="about__info">
              {info.map(({ label, value }) => (
                <li key={label} className="about__info-item">
                  <span className="about__info-label">{label}</span>
                  <span className="about__info-value">{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
