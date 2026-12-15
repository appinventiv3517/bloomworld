import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { Arrow, BouncyWord, Button, Counter, LineReveal, RollText, SampleChip, SectionLabel, domains, ease, type Domain } from './ui'

const pad = (i: number) => String(i + 1).padStart(2, '0')
const total = pad(domains.length - 1)

/** Break longer domain names into two balanced lines for display headlines */
function titleLines(name: string) {
  const words = name.split(' ')
  if (name.length <= 12 || words.length < 2) return [name]
  let best = 1
  let diff = Infinity
  for (let k = 1; k < words.length; k++) {
    const d = Math.abs(words.slice(0, k).join(' ').length - words.slice(k).join(' ').length)
    if (d < diff) (diff = d), (best = k)
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

/* ======================= DOMAIN NAVIGATOR — "One connected, curated world." ======================= */

/** Bento placement: Real Estate leads, then a row of four, then a row of three */
const span = [
  'md:col-span-2 md:row-span-2 lg:col-span-6',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-4',
  'lg:col-span-4',
  'md:col-span-2 lg:col-span-4',
]

export function DomainIndex() {
  const [hover, setHover] = useState<number | null>(null)
  const h = hover === null ? null : domains[hover]

  return (
    <section id="what" className="relative overflow-hidden bg-ink px-6 py-28 text-paper md:px-12 md:py-36">
      {/* Header */}
      <div className="relative flex items-end justify-between gap-10">
        <div>
          <SectionLabel n="02" light>
            What We Do
          </SectionLabel>
          <h2 className="mt-8 font-serif text-[12.5vw] font-normal leading-[1] tracking-[-0.02em] md:text-[6.2vw]">
            <LineReveal
              lines={[
                'One connected,',
                <>
                  curated{' '}
                  <em className="text-ember">
                    <BouncyWord>world.</BouncyWord>
                  </em>
                </>,
              ]}
              stagger={0.12}
            />
          </h2>
        </div>
        <WorldBadge />
      </div>

      {/* "I want to …" sentence navigator */}
      <div className="relative mt-14 md:mt-20">
        <div className="flex flex-wrap items-center gap-2 md:gap-3" onPointerLeave={() => setHover(null)}>
          <span className="mr-2 font-serif text-2xl italic text-paper/55 md:mr-3 md:text-4xl">I want to</span>
          {domains.map((d, i) => (
            <motion.a
              key={d.slug}
              href={`#domain-${d.slug}`}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              initial={{ opacity: 0, y: 20, rotate: i % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.05 }}
              className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-[15px] ring-1 transition-colors duration-300 md:px-5 md:py-2.5 md:text-lg ${
                hover === i ? 'text-ink ring-ember' : 'text-paper/85 ring-paper/20 hover:ring-paper/40'
              }`}
            >
              {hover === i && <motion.span layoutId="verb-blob" className="absolute inset-0 rounded-full bg-ember" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
              <span className={`relative font-serif text-xs italic ${hover === i ? 'text-ink/70' : 'text-ember'}`}>{pad(i)}</span>
              <span className="relative">
                <RollText>{d.verb}</RollText>
              </span>
            </motion.a>
          ))}
        </div>
        <div className="mt-5 h-6 overflow-hidden text-paper/55">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p key={h?.slug ?? 'hint'} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.4, ease }}>
              {h ? (
                <>
                  <span className="text-paper">{h.name}</span> <span className="text-ember">→</span> {h.brand}
                </>
              ) : (
                'Pick a word, or jump straight into any domain below.'
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Bento of domains */}
      <div className="relative mt-10 grid auto-rows-[250px] grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:auto-rows-[clamp(230px,31vh,310px)] lg:grid-cols-12">
        {domains.map((d, i) => (
          <DomainCard key={d.slug} d={d} i={i} big={i === 0} className={span[i]} active={hover === i} dim={hover !== null && hover !== i} onHover={setHover} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <SampleChip light />
        <p className="label text-paper/45">Eight domains · one standard of living</p>
      </div>
    </section>
  )
}

function DomainCard({ d, i, big, className, active, dim, onHover }: { d: Domain; i: number; big: boolean; className: string; active: boolean; dim: boolean; onHover: (i: number | null) => void }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 220, damping: 18 })
  const ix = useSpring(useTransform(mx, [-0.5, 0.5], ['3%', '-3%']), { stiffness: 120, damping: 20 })
  const iy = useSpring(useTransform(my, [-0.5, 0.5], ['3%', '-3%']), { stiffness: 120, damping: 20 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(my, [-0.5, 0.5], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(248,245,235,0.22), transparent 55%)`

  return (
    <motion.div
      className={`[perspective:1000px] ${className}`}
      initial={{ opacity: 0, y: 70, rotate: i % 2 ? 2.5 : -2.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ type: 'spring', stiffness: 90, damping: 16, delay: (i % 4) * 0.07 }}
    >
      <motion.a
        href={`#domain-${d.slug}`}
        aria-label={`${d.name} — ${d.brand}`}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerEnter={() => onHover(i)}
        onPointerLeave={() => (mx.set(0), my.set(0), onHover(null))}
        onFocus={() => onHover(i)}
        onBlur={() => onHover(null)}
        style={{ rotateX: rx, rotateY: ry }}
        animate={{ opacity: dim ? 0.38 : 1, scale: dim ? 0.97 : active ? 1.015 : 1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.45, ease }}
        className={`group relative block size-full overflow-hidden rounded-[28px] bg-deep outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-ember ${active ? 'shadow-[0_40px_80px_-30px_rgba(207,114,102,0.55)]' : ''}`}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-[4%] transition-transform duration-[1.2s] ease-bloom group-hover:scale-110">
            <motion.img style={{ x: ix, y: iy }} src={d.image} alt="" loading="lazy" className="size-full object-cover" />
          </div>
          {/* Readability scrim: light overall dim plus a deep black fade under the text */}
          <div className="absolute inset-0 bg-ink/25" />
          <div className="absolute inset-x-0 bottom-0 h-[80%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/50 to-transparent" />
          <motion.div aria-hidden style={{ background: glare }} className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="relative flex h-full flex-col justify-between p-5 [text-shadow:0_2px_18px_rgba(20,20,20,0.65)] md:p-6" style={{ transform: 'translateZ(40px)' }}>
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-paper/90 px-3 py-1 font-serif text-sm italic text-ink backdrop-blur">{pad(i)}</span>
            <span className="flex size-11 items-center justify-center rounded-full bg-paper text-ink transition-all duration-500 ease-bloom group-hover:scale-110 group-hover:bg-ember">
              <Arrow />
            </span>
          </div>
          <div>
            <p className={`font-serif italic leading-[0.9] text-ember ${big ? 'text-[clamp(3.5rem,7vw,7.5rem)]' : 'text-[clamp(2.4rem,3.4vw,3.6rem)]'}`}>
              <BouncyWord>{d.verb}</BouncyWord>
              <span className="text-paper/70">.</span>
            </p>
            <p className={`mt-2 font-serif leading-tight text-paper ${big ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}>{d.name}</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <p className="label text-paper/80">{d.brand}</p>
            </div>
            {big && <p className="mt-4 hidden max-w-md text-paper/85 md:block">{d.copy}</p>}
          </div>
        </div>
      </motion.a>
    </motion.div>
  )
}

/** Rotating seal: spins slowly, speeds up and grows when hovered */
function WorldBadge() {
  const text = 'Eight domains · One connected world · '
  return (
    <motion.a
      href="#domain-real-estate"
      aria-label="Start exploring with Real Estate"
      whileHover={{ scale: 1.12, rotate: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 12 }}
      className="group relative hidden size-40 shrink-0 items-center justify-center lg:flex"
    >
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0 size-full text-paper/70" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}>
        <defs>
          <path id="world-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[13px] uppercase tracking-[0.3em]">
          <textPath href="#world-ring">{text}</textPath>
        </text>
      </motion.svg>
      <span className="flex size-20 items-center justify-center rounded-full bg-ember text-ink transition-transform duration-500 ease-bloom group-hover:rotate-45">
        <Arrow className="scale-150" />
      </span>
    </motion.a>
  )
}

/* ======================= DOMAIN CHAPTERS — one dedicated section per domain ======================= */

function ChapterRail({ i, light = false }: { i: number; light?: boolean }) {
  return (
    <div className={`relative z-10 flex items-center justify-between ${light ? 'text-paper/70' : 'text-mist'}`}>
      <div className="label flex items-center gap-4">
        <span className={`font-serif text-base italic normal-case tracking-normal ${light ? 'text-ember' : 'text-deep'}`}>{pad(i)}</span>
        <span className="relative h-px w-16 overflow-hidden bg-current/25 md:w-24">
          <motion.span
            className="absolute inset-0 origin-left bg-current"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: (i + 1) / domains.length }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
          />
        </span>
        <span>
          Domain {pad(i)} / {total}
        </span>
      </div>
      <a href="#what" className="group label hidden items-center gap-2 md:flex">
        <span className="link-line">All domains</span> <Arrow className="rotate-[-90deg]" />
      </a>
    </div>
  )
}

/** Editorial split: headline, copy and highlights beside a parallax image */
function SplitChapter({ d, i, tone, reverse }: { d: Domain; i: number; tone: 'paper' | 'stone'; reverse: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const ghostY = useTransform(scrollYProgress, [0, 1], ['25%', '-25%'])
  const cardY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id={`domain-${d.slug}`} ref={ref} className={`relative overflow-hidden px-6 py-28 md:px-12 md:py-40 ${tone === 'stone' ? 'bg-stone' : 'bg-paper'}`}>
      <motion.span
        aria-hidden
        style={{ y: ghostY }}
        className={`pointer-events-none absolute top-24 select-none font-serif text-[46vw] italic leading-none text-ink/[0.04] md:text-[26vw] ${reverse ? '-right-[2vw]' : '-left-[2vw]'}`}
      >
        {pad(i)}
      </motion.span>

      <ChapterRail i={i} />

      <div className="relative z-10 mt-14 grid items-center gap-14 md:mt-20 lg:grid-cols-12 lg:gap-8">
        <div className={`lg:col-span-5 ${reverse ? 'lg:order-2 lg:col-start-8' : ''}`}>
          <p className="label text-deep">{d.brand}</p>
          <h2 className="mt-5 font-serif text-[13vw] font-normal leading-[0.98] tracking-[-0.025em] md:text-[clamp(3.5rem,5.4vw,6.5rem)]">
            <LineReveal lines={titleLines(d.name)} stagger={0.12} />
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/70">{d.copy}</p>
          <ul className="mt-10 max-w-md border-t border-ink/10">
            {d.points.map((p, k) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8, ease, delay: k * 0.08 }}
                className="group flex items-baseline justify-between border-b border-ink/10 py-4"
              >
                <span className="transition-transform duration-500 ease-bloom group-hover:translate-x-2">{p}</span>
                <span className="font-serif text-sm italic text-mist">{pad(k)}</span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Button dark href={d.href}>{d.slug === 'real-estate' ? 'Explore communities' : `Visit ${d.brand}`}</Button>
            <SampleChip />
          </div>
        </div>

        <div className={`relative lg:col-span-6 ${reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
          <motion.div
            initial={{ clipPath: 'inset(12% 12% 12% 12% round 220px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            data-cursor="view"
            className="relative aspect-[4/5] overflow-hidden bg-deep md:aspect-[5/6]"
          >
            <motion.img style={{ y: imgY, scale: 1.2 }} src={d.image} alt={`${d.name} — ${d.brand}`} loading="lazy" className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <span className="label absolute bottom-5 left-5 rounded-full bg-paper/85 px-3 py-1.5 text-ink backdrop-blur">{d.name}</span>
          </motion.div>
          {d.stat && (
            <motion.div
              style={{ y: cardY }}
              className={`absolute -bottom-10 w-52 rounded-[24px] bg-deep p-6 text-paper shadow-[0_30px_60px_-30px_rgba(146,42,34,0.8)] md:w-60 ${reverse ? '-right-2 md:-right-8' : '-left-2 md:-left-8'}`}
            >
              <p className="font-serif text-6xl leading-none md:text-7xl">
                <Counter to={d.stat.v} />
              </p>
              <p className="label mt-3 text-paper/75">{d.stat.k}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

/** Pinned, cinematic chapter: an inset frame opens to full-bleed as you scroll */
function ImmersiveChapter({ d, i }: { d: Domain; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const inset = useTransform(p, [0, 0.5], [16, 0])
  const round = useTransform(p, [0, 0.5], [40, 0])
  const clipPath = useTransform([inset, round], ([v, r]: number[]) => `inset(${v}% ${v * 1.2}% ${v}% ${v * 1.2}% round ${r}px)`)
  const imgScale = useTransform(p, [0, 1], [1.3, 1.02])
  const titleY = useTransform(p, [0, 0.55], ['0%', '-62%'])
  const titleScale = useTransform(p, [0, 0.55], [1, 0.72])
  const panelO = useTransform(p, [0.38, 0.62], [0, 1])
  const panelY = useTransform(p, [0.38, 0.62], [60, 0])
  const long = d.name.length > 12

  return (
    <section id={`domain-${d.slug}`} ref={ref} className="relative h-[230vh] bg-ink text-paper">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.img style={{ scale: imgScale }} src={d.image} alt={`${d.name} — ${d.brand}`} loading="lazy" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/50" />
        </motion.div>

        <div className="relative z-10 flex h-full flex-col px-6 pb-28 pt-24 md:px-12 md:pb-32 md:pt-28">
          <ChapterRail i={i} light />

          <div className="flex flex-1 items-center justify-center">
            <motion.h2
              style={{ y: titleY, scale: titleScale }}
              className={`text-center font-serif font-normal leading-[0.95] tracking-[-0.03em] ${long ? 'text-[11vw] md:text-[min(7.4vw,15vh)]' : 'text-[17vw] md:text-[min(12vw,24vh)]'}`}
            >
              <LineReveal lines={titleLines(d.name)} stagger={0.12} />
            </motion.h2>
          </div>

          <motion.div style={{ opacity: panelO, y: panelY }} className="grid gap-8 border-t border-paper/20 pt-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="label text-ember">{d.brand}</p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-paper/80">{d.copy}</p>
            </div>
            <ul className="space-y-2 md:col-span-4 md:col-start-6">
              {d.points.map((pt, k) => (
                <li key={pt} className="flex items-baseline gap-4 text-paper/80">
                  <span className="font-serif text-sm italic text-ember">{pad(k)}</span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-3 md:col-span-3 md:col-start-10 md:items-end">
              <Button href={d.href}>Discover</Button>
              <SampleChip light />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/** Rhythm of the page: alternating editorial spreads, with cinematic chapters as breathers */
const layout: { kind: 'split' | 'immersive'; tone?: 'paper' | 'stone'; reverse?: boolean }[] = [
  { kind: 'split', tone: 'paper', reverse: false }, // Real Estate
  { kind: 'split', tone: 'paper', reverse: true }, // Education
  { kind: 'immersive' }, // Hospitality
  { kind: 'split', tone: 'stone', reverse: false }, // Retail
  { kind: 'split', tone: 'paper', reverse: true }, // Healthcare
  { kind: 'immersive' }, // Facilities Management
  { kind: 'split', tone: 'stone', reverse: false }, // Landscaping
  { kind: 'immersive' }, // Sustainability and Community Services
]

export function DomainChapter({ i }: { i: number }) {
  const d = domains[i]
  const l = layout[i] ?? { kind: 'split', tone: 'paper', reverse: i % 2 === 1 }
  return l.kind === 'immersive' ? <ImmersiveChapter d={d} i={i} /> : <SplitChapter d={d} i={i} tone={l.tone ?? 'paper'} reverse={!!l.reverse} />
}
