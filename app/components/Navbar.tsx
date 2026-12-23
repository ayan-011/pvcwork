import React, { useEffect, useRef, useState } from 'react'

const links = ['Home', 'About', 'Products', 'Gallery', 'Contact']

const Navbar = () => {
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const lastScrollY = useRef(0)

  // hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY

      if (currentY < 10) {
        setVisible(true)
      } else if (currentY > lastScrollY.current + 5) {
        setVisible(false)
      } else if (currentY < lastScrollY.current - 5) {
        setVisible(true)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // find the section currently on screen
  useEffect(() => {
    const updateActive = () => {
      let current = 'Home'
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5

      links.slice(1).forEach((link) => {
        const section = document.getElementById(link.toLowerCase())
        if (!section) return

        // active once its top passes 40% of the screen, or at the page end
        if (atBottom || section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = link
        }
      })

      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  // lock page scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // close on Escape, and if the screen grows to desktop size
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Back button returns to home instead of leaving the site
  useEffect(() => {
    window.history.scrollRestoration = 'manual'

    const handleBack = () => {
      setMenuOpen(false)
      document.body.style.overflow = ''

      const id = window.history.state?.section
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [])

  // move to the section on click
  const scrollToSection = (link: string) => {
    setMenuOpen(false)
    document.body.style.overflow = '' // unlock scrolling before moving

    const id = link.toLowerCase()
    const inSection = Boolean(window.history.state?.section)

    if (id === 'home') {
      if (inSection) window.history.back() // the listener above scrolls to top
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const section = document.getElementById(id)
    if (!section) return

    // keep only ONE extra history entry, so a single Back goes home
    const state = { ...window.history.state, section: id }
    if (inSection) window.history.replaceState(state, '', `#${id}`)
    else window.history.pushState(state, '', `#${id}`)

    section.scrollIntoView({ behavior: 'smooth' })
  }

  // blue underline, grows from left to right
  const underline = (link: string) => (
    <span
      className={`absolute left-0 bottom-0 h-[2px] w-full bg-[#3f84dc] rounded-full
        origin-left transition-transform duration-300 ease-out
        ${active === link ? 'scale-x-100' : 'scale-x-0'}`}
    />
  )

  return (
    <>
      {/* NAVBAR (hides on scroll down) */}
      <div
        className={`fixed top-3 inset-x-0 z-40 flex justify-center pointer-events-none
          transition-transform duration-500 ease-in-out will-change-transform px-2 md:px-0
          ${visible ? 'translate-y-0' : '-translate-y-[200%]'}`}
      >
        <div className="navbar pointer-events-auto rounded-full w-full md:w-[70vw] h-[17vw] sm:h-[9vw] md:h-[5.5vw]
          bg-white/[0.03] backdrop-blur-xl border border-white/20 shadow-md
          px-[5vw] sm:px-[4vw] md:px-[3vw] flex items-center justify-between text-gray-500
          text-[4.4vw] sm:text-[3vw] md:text-[1.2vw] select-none">

          <div className="content">
            <div className="navbar font-semibold font-[Plus_Jakarta_Sans] italic">Ahaan</div>
          </div>

          <div className="details md:flex hidden gap-[6vw]">
            <div className="options flex gap-[2vw] items-center">
              {links.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => scrollToSection(link)}
                  className="Home relative cursor-pointer pb-1"
                >
                  {link}
                  {underline(link)}
                </button>
              ))}
            </div>
            <div className="contact flex gap-[1.5vw] items-center">
              <div className="Home">
                <img src="/icons/contact.png" alt="" className="w-[2.2vw]" />
              </div>
              <div className="Home">
                <img src="/icons/whatsapp.png" alt="" className="w-[2.2vw]" />
              </div>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex flex-col gap-1 md:hidden p-2"
          >
            <div className="h-[2px] w-[20px] bg-[#3f84dc] rounded-full"></div>
            <div className="h-[2px] w-[20px] bg-[#3f84dc] rounded-full"></div>
            <div className="h-[2px] w-[20px] bg-[#3f84dc] rounded-full"></div>
          </button>
        </div>
      </div>

      {/* BLUR BACKDROP (outside the navbar wrapper so it covers everything) */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`md:hidden fixed inset-0 z-[60] bg-black/30 backdrop-blur-md
          transition-opacity duration-500 ease-in-out
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* SLIDE-IN PANEL FROM RIGHT */}
      <aside
        className={`md:hidden fixed top-0 right-0 z-[70] h-full w-[75vw] max-w-[320px]
          bg-white/10 backdrop-blur-xl border-l border-white/20 shadow-2xl
          text-gray-900 flex flex-col py-6
          transition-transform duration-500 ease-in-out will-change-transform
          ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-white/20 border-b px-6">
          <div className="font-semibold font-[Plus_Jakarta_Sans] italic text-lg">Ahaan</div>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-2xl leading-none p-2"
          >
            ✕
          </button>
        </div>

        <nav className="mt-10 flex flex-col gap-6 text-lg px-6">
          {links.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(link)
              }}
              style={{ transitionDelay: menuOpen ? `${150 + i * 60}ms` : '0ms' }}
              className={`relative self-start pb-1 transition-all duration-500
                ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}
            >
              {link}
              {underline(link)}
            </a>
          ))}
        </nav>

        <div className="mt-auto flex gap-5 items-center px-6">
          <img src="/icons/contact.png" alt="Contact" className="w-8" />
          <img src="/icons/whatsapp.png" alt="WhatsApp" className="w-8" />
        </div>
      </aside>
    </>
  )
}

export default Navbar