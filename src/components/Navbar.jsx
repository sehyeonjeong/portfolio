import { useState } from 'react'
import './Navbar.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const handleClose = () => setOpen(false)

  return (
    <nav className={`navbar ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__logo" onClick={handleClose}>
          AfreSH<span>.page</span>
        </a>

        <ul className="navbar__links">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} onClick={handleClose}>{label}</a>
            </li>
          ))}
        </ul>

        <button
          className="navbar__toggle"
          onClick={() => setOpen(v => !v)}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
