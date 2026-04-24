import './Projects.css'
import Reveal from './Reveal'

const projects = [
  {
    id: 1,
    title: '신한금융그룹',
    desc: '신한금융그룹 공식 웹사이트 퍼블리싱 100% 담당. GSAP ScrollTrigger와 Locomotive Scroll을 활용한 동적 모션, Swiper 슬라이더, 반응형 구현.',
    tags: ['HTML', 'CSS', 'jQuery', 'GSAP', 'ScrollTrigger', 'Swiper', 'Locomotive Scroll', '반응형'],
    thumb: '/images/shinhan.png',
    demo: 'https://www.shinhangroup.com/kr/main',
    github: null,
  },
  {
    id: 2,
    title: '등기통',
    desc: '부동산 공부 검색 서비스 UI 퍼블리싱 100% 담당. GSAP을 활용한 인터랙션 구현.',
    tags: ['HTML', 'CSS', 'jQuery', 'GSAP', '반응형'],
    thumb: '/images/deunggitong.jpg',
    demo: 'https://www.afresh.page/DGT',
    github: null,
  },
  {
    id: 3,
    title: '2019 연희걷다',
    desc: '로컬 페스티벌 공식 웹사이트 퍼블리싱. 행사 정보 및 일정 안내 페이지 제작.',
    tags: ['HTML', 'CSS', 'jQuery', '반응형'],
    thumb: '/images/yeonhui-festival.jpg',
    demo: 'https://www.afresh.page/yeonhui-festival',
    github: null,
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <Reveal><p className="section-label">Projects</p></Reveal>
        <Reveal delay={100}><h2 className="section-title">작업물</h2></Reveal>
        <div className="projects__grid">
          {projects.map(({ id, title, desc, tags, thumb, demo, github }, i) => (
            <Reveal key={id} delay={i * 100}>
              <div className="project-card">
                <div className="project-card__thumb">
                  {thumb
                    ? <img src={thumb} alt={title} />
                    : <span className="project-card__thumb-placeholder">{title}</span>
                  }
                </div>
                <div className="project-card__body">
                  <ul className="project-card__tags">
                    {tags.map(t => (
                      <li key={t} className="project-card__tag">{t}</li>
                    ))}
                  </ul>
                  <h3 className="project-card__title">{title}</h3>
                  <p className="project-card__desc">{desc}</p>
                  <div className="project-card__links">
                    {demo && (
                      <a href={demo} target="_blank" rel="noreferrer" className="project-card__link">
                        라이브 데모
                      </a>
                    )}
                    {github && (
                      <a href={github} target="_blank" rel="noreferrer" className="project-card__link">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
