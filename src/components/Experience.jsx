import './Experience.css'
import Reveal from './Reveal'

const careers = [
  {
    id: 1,
    period: '2023.03 — 재직중',
    company: '(주)미디어포스얼라이언스',
    rank: '책임',

    projects: [
      { name: 'IBK기업은행 i-ONE Bank 앱 UI·UX 전면 개편', period: '2024.12 — 2025.07', pct: 50, desc: 'i-ONE Bank 앱 UI·UX 전면 개편 퍼블리싱. IDS 및 접근성 준수. 통합테스트 수행.' },
      { name: '신한카드 아름인 구축 프로젝트', period: '2024.06 — 2024.09', pct: 60, desc: '아름인 메인/서브페이지 고도화 퍼블리싱. 신한SOL DX 가이드 및 접근성 준수. 퍼블리싱 PA 담당.' },
      { name: '하나모임통장 구축 프로젝트', period: '2024.07 — 2024.09', pct: 60, desc: '하나은행 가이드 접근성 준수 퍼블리싱. 통합테스트 수행.' },
      { name: '신한금융그룹 구축 프로젝트', period: '2024.04 — 2024.05', pct: 50, desc: 'GSAP + ScrollTrigger 모션·애니메이션 담당. 소개·윤리·ESG 페이지 등 구조변경. 퍼블리싱 PA 담당.' },
      { name: '하나은행 하나 합 운영 프로젝트', period: '2023.10 — 2023.12', pct: 80, desc: '연말 모아보기 이벤트 Swiper Card 애니메이션 구현. 퍼블리싱 PA 담당.' },
      { name: '신한카드 현대차 인증 중고차 프로젝트', period: '2023.05 — 2023.06', pct: 40, desc: '접근성 준수 퍼블리싱 수행. 퍼블리싱 PA 담당.' },
    ],
  },
  {
    id: 2,
    period: '2022.07 — 2022.11',
    company: '플랜엠코퍼레이션',
    rank: '과장',

    projects: [
      { name: '자사몰 페이지 운영 및 구축', period: '2022.07 — 2022.11', pct: 100, desc: '자사몰 페이지 기획, 퍼블리싱 진행.' },
    ],
  },
  {
    id: 3,
    period: '2021.05 — 2022.05',
    company: '금단에프앤디',
    rank: '매니저',

    projects: [
      { name: '자사몰 페이지 운영 및 구축', period: '2021.05 — 2022.05', pct: 100, desc: '자사몰 페이지 디자인, 퍼블리싱 진행.' },
    ],
  },
  {
    id: 4,
    period: '2019.09 — 2021.05',
    company: '주식회사 커넥티드 유니버스',
    rank: '매니저',

    projects: [
      { name: '자사 페이지 운영 및 구축', period: '2019.09 — 2021.05', pct: 100, desc: '자사 페이지 디자인, 퍼블리싱 진행. 이벤트 페이지 디자인 및 퍼블리싱. (HTML, CSS, JS, PHP)' },
    ],
  },
  {
    id: 5,
    period: '2016.07 — 2019.07',
    company: '인터프로커뮤니케이션',
    rank: '대리',

    projects: [
      { name: '자사몰 페이지 운영 및 구축', period: '2016.07 — 2019.07', pct: 100, desc: '자사 페이지 디자인, 퍼블리싱 진행. 이벤트 페이지 디자인 및 퍼블리싱. (HTML, CSS, JS, PHP)' },
    ],
  },
]

const education = [
  {
    id: 1,
    period: '2010.03 — 2016.02',
    institution: '단국대학교 천안캠퍼스',
    detail: '디자인학부 시각디자인과 졸업',
  },
  {
    id: 2,
    period: '2016.01 — 2016.06',
    institution: '더조은아카데미',
    detail: '디지털앱&웹디자인 교육 이수',
  },
]


export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">

        <Reveal><p className="section-label">Experience</p></Reveal>
        <Reveal delay={100}><h2 className="section-title">경력</h2></Reveal>
        <div className="timeline">
          {careers.map(({ id, period, company, rank, projects }, i) => (
            <Reveal key={id} delay={i * 80}>
            <div className="timeline-item">
              <div className="timeline-item__left">
                <p className="timeline-item__period">{period}</p>
                <p className="timeline-item__company">{company}</p>
                <p className="timeline-item__rank">{rank}</p>
              </div>
              <div className="timeline-item__right">
                <ul className="timeline-item__projects">
                  {projects.map((p) => (
                    <li key={p.name} className="project-entry">
                      <div className="project-entry__header">
                        <span className="project-entry__name">{p.name}</span>
                        <span className="project-entry__meta">
                          {p.pct !== null ? `기여도 ${p.pct}% · ` : ''}{p.period}
                        </span>
                      </div>
                      <p className="project-entry__desc">{p.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

        <Reveal><p className="section-label" style={{ marginTop: '80px' }}>Education</p></Reveal>
        <Reveal delay={100}><h2 className="section-title">학력 및 교육</h2></Reveal>
        <div className="timeline">
          {education.map(({ id, period, institution, detail }, i) => (
            <Reveal key={id} delay={i * 80}>
            <div className="timeline-item">
              <div className="timeline-item__left">
                <p className="timeline-item__period">{period}</p>
              </div>
              <div className="timeline-item__right">
                <h3 className="timeline-item__role">{institution}</h3>
                <p className="timeline-item__desc">{detail}</p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
