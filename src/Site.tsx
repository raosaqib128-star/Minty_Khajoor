import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, BookOpen, CheckCircle2, Menu, X } from 'lucide-react'
import { Features } from './Artwork'

export const tagline = 'Asli Mezbani, Minty Khajoor Ki Nishani'
const links = [
  ['home', 'Home'], ['product', 'Our Product'], ['about', 'About Us'],
  ['process', 'Our Process'], ['impact', 'Our Impact'], ['team', 'Our Team'], ['contact', 'Contact']
]

export function Brand() {
  return <a href="#home" className="brand" aria-label="Khajoor Mintz home">
    <img src="./palm.svg" alt="" width="50" height="54" />
    <span>Khajoor<br/>Mintz</span>
  </a>
}

export function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')]
    function updateActive() {
      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = section.id
      }
      setActive(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    function resize() { if (window.innerWidth > 1060) setOpen(false) }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('resize', resize)
    }
  }, [open])

  return <header className="masthead" ref={header} onClick={e => {
    if ((e.target as Element).closest('a')) setOpen(false)
  }}>
    <div className="wrap flex items-center justify-between">
      <Brand />
      <button type="button" ref={menuButton} className="menu-toggle" aria-controls="navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={open ? 'visible-menu' : ''} aria-label="Main navigation">
        {links.map(([id, label]) =>
          <a href={'#'+id} key={id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        )}
        <a href="#product" className="button menu-discover">Discover Our Product <ArrowUpRight size={16}/></a>
      </nav>
      <a className="button discover" href="#product">Discover Our Product <ArrowUpRight size={18} /></a>
    </div>
  </header>
}

export function Hero() {
  return <>
    <section className="hero" id="home" aria-labelledby="headline">
      <picture>
        <img src="./images/banner.webp" width="1881" height="836" fetchPriority="high"
          alt="Khajoor Mintz Original 10g concept pouch with diced dates and fresh mint" />
      </picture>
      <div className="wrap">
        <div className="hero-copy">
          <p className="tagline" lang="ur-Latn"><span className="flourish" aria-hidden="true" />{tagline}</p>
          <h1 id="headline">Tradition Meets<br/>a <em>Refreshing Twist.</em></h1>
          <p className="intro">Discover Khajoor Mintz — bite-sized dried dates with a refreshing mint flavour, thoughtfully designed for a different snacking experience.</p>
          <div className="flex items-center hero-actions">
            <a className="button" href="#product">Explore Our Product <ArrowRight size={19}/></a>
            <a className="button outline-btn" href="#about"><BookOpen size={18} strokeWidth={1.65}/> Our Story</a>
          </div>
        </div>
      </div>
    </section>
    <Features />
  </>
}

export function Contact() {
  const [complete, setComplete] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setComplete(true)
  }
  return <section id="contact" className="contact pad">
    <div className="wrap split">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Let’s <em>talk.</em></h2>
        <p>Would you try a mint-coated date? Tell us what you’d like to know about the flavour, the pouch or the idea behind it.</p>
        <p id="demo-note" className="note">This is a demo form. Messages are neither sent nor stored.</p>
      </div>
      <form onSubmit={submit} onInput={() => setComplete(false)} aria-describedby="demo-note">
        <div className="grid sm:grid-cols-2 gap-5">
          <label>Name<input autoComplete="name" required maxLength={100} pattern={'.*\\S.*'} title="Enter your name" /></label>
          <label>Email<input type="email" autoComplete="email" required maxLength={254}/></label>
        </div>
        <label>Message<textarea required rows={4} maxLength={1500}
          onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter a message.')} /></label>
        <div className="flex items-center gap-5 flex-wrap">
          <button className="button" type="submit">Send Message <ArrowRight size={18}/></button>
          <p role="status">{complete && <><CheckCircle2 size={18}/>Demo complete. Nothing was sent.</>}</p>
        </div>
      </form>
    </div>
  </section>
}

export function Footer() {
  return <footer>
    <div className="wrap">
      <div className="foot-top">
        <div>
          <Brand />
          <p lang="ur-Latn" className="motto">{tagline}</p>
          <p>A Pakistani snack concept pairing bite-sized dried dates with cooling mint in a 10g pouch.</p>
        </div>
        <nav aria-label="Footer">
          {[...links.slice(0, 4), ['market', 'Our Market'], ['business', 'Business Plan'], ...links.slice(4)].map(([id, title]) =>
            <a key={id} href={'#'+id}>{title}</a>)}
        </nav>
        <a className="top-link" href="#home" aria-label="Back to top"><ArrowUp size={21}/></a>
      </div>
      <div className="foot-bottom flex justify-between gap-3 flex-wrap">
        <span>© {new Date().getFullYear()} Khajoor Mintz. All rights reserved.</span>
        <span>IoBM Entrepreneurship Project · Karachi, Pakistan</span>
      </div>
    </div>
  </footer>
}
