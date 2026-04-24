import './Contact.css'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <Reveal><p className="section-label">Contact</p></Reveal>
        <div className="contact__inner">
          <Reveal delay={100}><h2 className="contact__heading">함께 일하고 싶으신가요?</h2></Reveal>
          <Reveal delay={200}><p className="contact__sub">퍼블리싱, 협업, 채용 문의 모두 환영합니다.</p></Reveal>
          <Reveal delay={300}>
            <a href="mailto:AfreSH@AfreSH.page" className="contact__email">
              ✉ AfreSH@AfreSH.page
            </a>
          </Reveal>
          <Reveal delay={400}>
            <ul className="contact__links">
              <li>
                <a href="https://github.com/sehyeonjeong" target="_blank" rel="noreferrer" className="contact__link">GitHub</a>
              </li>
              <li>
                <a href="tel:010-4106-7529" className="contact__link">010-4106-7529</a>
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <footer className="contact__footer">
            © 2023 AfreSH. Built with React + Vite.
          </footer>
        </Reveal>
      </div>
    </section>
  )
}
