import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { Logo, Magnetic, RollText, ease, img, properties, domains } from './ui'

/* ---------- Loader ---------- */

export function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0)
  const [exit, setExit] = useState(false)
  useEffect(() => {
    const steps = [25, 50, 75, 100]
    const timers = steps.map((s, i) => setTimeout(() => setPct(s), 350 + i * 330))
    timers.push(setTimeout(() => setExit(true), 1900))
    timers.push(setTimeout(onDone, 2900))
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-paper text-ink"
      animate={exit ? { clipPath: 'circle(0% at 50% 50%)' } : { clipPath: 'circle(150% at 50% 50%)' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="absolute size-3 rounded-full bg-deep"
        initial={{ scale: 0 }}
        animate={{ scale: exit ? 0 : [0, 1, 18, 14] }}
        transition={{ duration: 1.8, ease, times: [0, 0.2, 0.7, 1] }}
        style={{ opacity: 0.08 }}
      />
      <motion.div initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, ease }}>
        <div className="relative overflow-hidden">
          <Logo className="h-12 text-deep md:h-16" />
          <motion.span className="absolute inset-0 origin-right bg-paper" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: 1.2, ease, delay: 0.2 }} />
        </div>
      </motion.div>
      <div className="absolute inset-x-8 bottom-10 flex items-end justify-between md:inset-x-14">
        <span className="label text-mist">Curated Community Living</span>
        <span className="font-serif text-6xl leading-none tabular-nums md:text-8xl">
          <AnimatePresence mode="popLayout">
            <motion.span key={pct} initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={{ duration: 0.4, ease }} className="inline-block">
              {String(pct).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <motion.div className="absolute bottom-0 left-0 h-px bg-ink" animate={{ width: `${pct}%` }} transition={{ duration: 0.5, ease }} />
    </motion.div>
  )
}

/* ---------- Page transition (anchor navigation) ---------- */

export function useTransitionNav() {
  const [active, setActive] = useState(false)
  const go = (hash: string) => {
    setActive(true)
    setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    }, 650)
    setTimeout(() => setActive(false), 800)
  }
  const overlay = (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-[140] flex items-center justify-center bg-deep text-paper"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div initial={{ scale: 0.6, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.7, ease }}>
            <Logo className="h-12 text-paper" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
  return { go, overlay }
}

/* ---------- Header ---------- */

const nav = [
  { label: 'Who We Are', href: '#intro' },
  { label: 'What We Do', href: '#what' },
  { label: 'Properties', href: '#properties' },
  { label: 'Our Story', href: '#story' },
  { label: 'Media Centre', href: '#media' },
]

function useActiveSection() {
  const [active, setActive] = useState('#top')
  useEffect(() => {
    const ids = ['top', 'intro', 'what', 'properties', 'story', 'media', 'footer']
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export function Header({ onMenu, go, lang, setLang, ready }: { onMenu: () => void; go: (h: string) => void; lang: string; setLang: (l: string) => void; ready: boolean }) {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [compact, setCompact] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const [pillHover, setPillHover] = useState(false)
  const active = useActiveSection()
  const ring = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 60)
    if (v < 200) setCompact(false)
    else if (v > prev + 6) setCompact(true)
    else if (v < prev - 10) setCompact(false)
  })

  // Light chrome over the hero, cream glass once content scrolls beneath
  const light = !scrolled
  const collapsed = compact && !pillHover
  const current = nav.find((n) => n.href === active)

  const drop = (i: number) => ({
    initial: { y: -60, opacity: 0 },
    animate: ready ? { y: 0, opacity: 1 } : {},
    transition: { type: 'spring' as const, stiffness: 260, damping: 22, delay: 0.9 + i * 0.08 },
  })

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      <motion.div
        className="flex items-center justify-between gap-4 px-4 md:px-8"
        animate={{ paddingTop: scrolled ? 14 : 26 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="flex items-center gap-4 xl:gap-8">
        {/* Logo */}
        <motion.a {...drop(0)} href="#top" onClick={(e) => (e.preventDefault(), go('#top'))} aria-label="Bloom Holding home" className="pointer-events-auto relative">
          <motion.span
            className={`flex items-center rounded-full transition-colors duration-500 ${light ? 'text-paper' : 'bg-paper/80 px-5 text-deep shadow-[0_12px_40px_-18px_rgba(146,42,34,0.45)] backdrop-blur-xl'}`}
            animate={{ height: scrolled ? 48 : 56 }}
            whileHover={{ rotate: -4, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
          >
            <Logo className={`transition-[height] duration-500 ease-bloom ${scrolled ? 'h-6' : 'h-9 md:h-10'}`} />
          </motion.span>
        </motion.a>

        </div>

        {/* Right cluster */}
        <div className="pointer-events-auto flex items-center gap-2 md:gap-3">
          <motion.button
            {...drop(2)}
            onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
            aria-label="Switch language"
            className={`relative hidden h-11 items-center rounded-full p-1 text-[12px] backdrop-blur-xl transition-colors duration-500 sm:flex ${light ? 'bg-ink/25 text-paper ring-1 ring-paper/20' : 'bg-paper/80 text-ink ring-1 ring-deep/10'}`}
          >
            {['EN', 'AR'].map((l) => (
              <span key={l} className="relative flex h-9 w-11 items-center justify-center">
                {lang === l && <motion.span layoutId="lang-thumb" className={`absolute inset-0 rounded-full ${light ? 'bg-paper' : 'bg-deep'}`} transition={{ type: 'spring', stiffness: 400, damping: 28 }} />}
                <span className={`relative transition-colors ${lang === l ? (light ? 'text-deep' : 'text-paper') : ''}`}>{l === 'EN' ? 'EN' : 'عربي'}</span>
              </span>
            ))}
          </motion.button>

          <motion.div {...drop(3)} className="hidden md:block">
            <Magnetic>
              <a
                href="#footer"
                onClick={(e) => (e.preventDefault(), go('#footer'))}
                className={`group relative flex h-11 items-center overflow-hidden rounded-full px-5 text-[13px] transition-colors duration-500 ${light ? 'text-paper ring-1 ring-paper/50' : 'bg-paper/80 text-deep ring-1 ring-deep/15 backdrop-blur-xl'}`}
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-deep transition-transform duration-500 ease-bloom group-hover:translate-y-0" />
                <span className="relative transition-colors duration-300 group-hover:text-paper">
                  <RollText>Contact Us</RollText>
                </span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div {...drop(4)}>
            <Magnetic strength={0.5}>
              <button onClick={onMenu} data-cursor="menu" aria-label="Open menu" className="group relative flex size-14 items-center justify-center rounded-full bg-deep text-paper shadow-[0_12px_30px_-10px_rgba(146,42,34,0.7)]">
                <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                  <circle cx="28" cy="28" r="26.5" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
                  <motion.circle cx="28" cy="28" r="26.5" fill="none" stroke="#f8f5eb" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: ring }} />
                </svg>
                <span className="relative flex flex-col items-end gap-[5px]">
                  <span className="h-[1.5px] w-5 rounded bg-current transition-all duration-500 ease-bloom group-hover:w-3" />
                  <span className="h-[1.5px] w-3 rounded bg-current transition-all duration-500 ease-bloom group-hover:w-5" />
                </span>
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
      <div className="pointer-events-none fixed inset-x-0 bottom-6 hidden justify-center xl:flex">
        {/* Floating bottom dock — keeps the top-centre (camera notch) clear */}
        <motion.nav
          initial={{ y: 80, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 1.1 }}
          onPointerEnter={() => setPillHover(true)}
          onPointerLeave={() => (setPillHover(false), setHover(null))}
          style={{ borderRadius: 999 }}
          className={`pointer-events-auto flex items-center p-1.5 shadow-[0_20px_50px_-20px_rgba(20,20,20,0.5)] backdrop-blur-xl transition-colors duration-500 ${
            light ? 'bg-ink/25 text-paper ring-1 ring-paper/20' : 'bg-paper/80 text-ink shadow-[0_12px_40px_-18px_rgba(146,42,34,0.45)] ring-1 ring-deep/10'
          }`}
        >
          {collapsed ? (
              <motion.button
                key="compact"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-10 items-center gap-3 px-4 text-[13px]"
                onClick={() => setPillHover(true)}
              >
                <motion.span className="size-2 rounded-full bg-deep" animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} />
                <AnimatePresence mode="popLayout">
                  <motion.span key={current?.label ?? 'Bloom'} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                    {current?.label ?? 'Curated Community Living'}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            ) : (
              <motion.div key="full" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center">
                {nav.map((n) => {
                  const on = active === n.href
                  return (
                    <a
                      key={n.href}
                      href={n.href}
                      onPointerEnter={() => setHover(n.href)}
                      onClick={(e) => (e.preventDefault(), go(n.href))}
                      className="group relative flex h-10 items-center whitespace-nowrap px-4 text-[13px]"
                    >
                      {hover === n.href && (
                        <motion.span layoutId="nav-blob" className={`absolute inset-0 rounded-full ${light ? 'bg-paper' : 'bg-deep'}`} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                      )}
                      <span className={`relative transition-colors duration-300 ${hover === n.href ? (light ? 'text-deep' : 'text-paper') : ''}`}>
                        <RollText>{n.label}</RollText>
                      </span>
                      {on && hover !== n.href && <motion.span layoutId="nav-dot" className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />}
                    </a>
                  )
                })}
              </motion.div>
            )}
        </motion.nav>
      </div>
    </header>
  )
}

/* ---------- Menu overlay ---------- */

const menu = [
  { label: 'Who We Are', href: '#intro', subs: ['Overview', 'Our Story', 'Leadership Team'], image: img('1512453979798-5ea266f8880c', 1200, 1400) },
  { label: 'What We Do', href: '#what', subs: domains.map((d) => d.name), image: domains[0].image },
  { label: 'Properties', href: '#properties', subs: properties.slice(0, 5).map((p) => p.name), image: properties[1].image },
  { label: 'Media Centre', href: '#media', subs: ['News', 'Press Releases', 'Gallery'], image: img('1486406146926-c627a92ad1ab', 1200, 1400) },
  { label: 'Careers', href: '#footer', subs: ['Life at Bloom', 'Open Positions'], image: img('1511895426328-dc8714191300', 1200, 1400) },
  { label: 'Contact Us', href: '#footer', subs: ['Sales Enquiry', 'Customer Care'], image: img('1518684079-3c830dcef090', 1200, 1400) },
]

export function Menu({ open, onClose, go }: { open: boolean; onClose: () => void; go: (h: string) => void }) {
  const [hover, setHover] = useState(0)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] overflow-y-auto bg-deep text-paper"
          initial={{ clipPath: 'circle(0% at calc(100% - 80px) 50px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 80px) 50px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 80px) 50px)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-modal
        >
          <div className="flex items-center justify-between px-6 pt-7 md:px-12">
            <Logo className="h-8 text-paper" />
            <Magnetic strength={0.5}>
              <button onClick={onClose} className="label flex h-12 items-center gap-3 rounded-full bg-paper px-5 text-ink">
                <span className="relative size-3">
                  <span className="absolute top-1/2 h-px w-3 rotate-45 bg-current" />
                  <span className="absolute top-1/2 h-px w-3 -rotate-45 bg-current" />
                </span>
                Close
              </button>
            </Magnetic>
          </div>

          <div className="grid gap-10 px-6 pb-10 pt-10 md:px-12 lg:grid-cols-[1.25fr_1fr] lg:pt-14">
            <ul>
              {menu.map((m, i) => (
                <motion.li
                  key={m.label}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.9, ease }}
                  onPointerEnter={() => setHover(i)}
                  className="border-b border-paper/10"
                >
                  <a
                    href={m.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onClose()
                      go(m.href)
                    }}
                    className="group flex items-baseline gap-5 py-3 md:py-4"
                  >
                    <span className="font-serif text-sm text-sand">0{i + 1}</span>
                    <span className={`font-serif text-5xl leading-none transition-all duration-700 ease-bloom md:text-7xl ${hover === i ? 'translate-x-4 text-paper' : 'text-paper/35'}`}>
                      {m.label}
                    </span>
                  </a>
                  <AnimatePresence>
                    {hover === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                        <div className="flex flex-wrap gap-x-6 gap-y-2 pb-5 pl-12 text-sm text-paper/70">
                          {m.subs.map((s) => (
                            <span key={s} className="link-line">
                              {s}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </ul>

            <div className="relative hidden overflow-hidden rounded-[28px] bg-ink lg:block">
              <AnimatePresence initial={false}>
                <motion.img
                  key={hover}
                  src={menu[hover].image}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                  initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.2 }}
                  animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  transition={{ duration: 1, ease }}
                />
              </AnimatePresence>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <span className="label rounded-full bg-paper/85 px-4 py-2 text-ink backdrop-blur">{menu[hover].label}</span>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8, ease }} className="grid gap-6 border-t border-paper/10 px-6 py-8 text-sm text-paper/60 md:grid-cols-4 md:px-12">
            <div>
              <p className="label mb-3 text-sand">E-Services</p>
              <p>Bloom Community App · Bloom Super App · Bloom Partners App</p>
            </div>
            <div>
              <p className="label mb-3 text-sand">Quick links</p>
              <p>Construction Updates · Become a Partner</p>
            </div>
            <div>
              <p className="label mb-3 text-sand">Contact</p>
              <p>Sales · Customer Care</p>
            </div>
            <div className="md:text-right">
              <p className="label mb-3 text-sand">Language</p>
              <p>English / عربي</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
