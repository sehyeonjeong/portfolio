import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">

        <div className="hero__left">
          <p className="hero__greeting hero__animate" style={{ animationDelay: '0ms' }}>
            // hello, I'm
          </p>
          <h1 className="hero__title hero__animate" style={{ animationDelay: '100ms' }}>
            Jeong Sehyeon
          </h1>
          <div className="hero__sub hero__animate" style={{ animationDelay: '220ms' }}>
            <span className="hero__tag">Web Publisher → Frontend Developer</span>
          </div>
          <p className="hero__desc hero__animate" style={{ animationDelay: '320ms' }}>
            웹 퍼블리싱으로 다져온 마크업 감각을 바탕으로<br />
            프론트엔드 개발자로 성장해 나가고 있습니다.
          </p>
          <div className="hero__actions hero__animate" style={{ animationDelay: '420ms' }}>
            <a href="#projects" className="btn btn--primary">프로젝트 보기</a>
            <a href="#contact" className="btn btn--outline">연락하기</a>
          </div>
        </div>



      </div>

      <div className="container">
        <div className="hero__scroll hero__animate" style={{ animationDelay: '600ms' }}>
          <span className="hero__scroll-text">SCROLL</span>
          <svg className="hero__scroll-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
