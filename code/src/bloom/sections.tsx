import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { Arrow, BouncyWord, Logo, Button, RollText, useVelocitySkew, Counter, LineReveal, Magnetic, SectionLabel, domains, ease, img, properties, services } from './ui'
import heroImg from '../assets/world/hero.jpg'
import introFamilyImg from '../assets/world/intro-family.jpg'
import campusImg from '../assets/world/campus.jpg'
import story2007Img from '../assets/world/story-2007.jpg'
import story2016Img from '../assets/world/story-2016.jpg'
import story2024Img from '../assets/world/story-2024.jpg'

/* ======================= HERO (pinned, contracts into content) ======================= */

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const scale = useTransform(p, [0, 1], [1, 0.82])
  const radius = useTransform(p, [0, 0.6], [0, 36])
  const imgY = useTransform(p, [0, 1], ['0%', '12%'])
  const textY = useTransform(p, [0, 1], ['0%', '-40%'])
  const textO = useTransform(p, [0, 0.5], [1, 0])

  const mx = useSpring(0, { stiffness: 60, damping: 20 })
  const my = useSpring(0, { stiffness: 60, damping: 20 })
  const imgX = useTransform(mx, (v) => v * -18)
  const imgYc = useTransform(my, (v) => v * -12)
  const wordX = useTransform(mx, (v) => v * 14)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTick((n) => (n + 1) % domains.length), 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="top" ref={ref} className="relative h-[180vh] bg-paper">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        onPointerMove={(e) => {
          mx.set(e.clientX / window.innerWidth - 0.5)
          my.set(e.clientY / window.innerHeight - 0.5)
        }}
      >
        <motion.div style={{ scale, borderRadius: radius }} className="relative h-full w-full overflow-hidden bg-deep">
          <motion.div
            className="absolute -inset-[6%]"
            style={{ y: imgY }}
            initial={{ clipPath: 'inset(42% 38% 42% 38% round 200px)', scale: 1.25 }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1 } : {}}
            transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img
              style={{ x: imgX, y: imgYc }}
              src={heroImg}
              alt="Dusk over a connected Bloom community of homes, schools and waterfront promenades"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/70" />
          </motion.div>

          <motion.div style={{ y: textY, opacity: textO }} className="relative z-10 flex h-full flex-col justify-end px-6 pb-12 pt-32 text-paper md:px-12 md:pb-14 xl:pb-28">
            <motion.p initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1.2, duration: 1, ease }} className="label mb-6 text-paper/75">
              Curated Community Living — Abu Dhabi · Dubai
            </motion.p>
            <h1 className="font-serif text-[min(14vw,12vh)] font-normal leading-[1] tracking-[-0.02em] md:text-[min(8.4vw,14vh)]">
              {[
                ['Welcome to'],
                ['Bloom', true],
                ['World'],
              ].map(([w, accent], i) => (
                <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em] pt-[0.04em]">
                  <motion.span
                    className={`inline-block ${accent ? 'text-sand' : ''} ${i === 2 ? 'md:ml-[18vw]' : i === 1 ? 'md:ml-[6vw]' : ''}`}
                    style={i === 1 ? { x: wordX } : undefined}
                    initial={{ y: '105%' }}
                    animate={ready ? { y: 0 } : {}}
                    transition={{ delay: 0.9 + i * 0.12, duration: 1.3, ease }}
                  >
                    <BouncyWord>{w as string}</BouncyWord>
                  </motion.span>
                </span>
              ))}
            </h1>
            <div className="mt-[min(2.5rem,4vh)] flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.5, duration: 1, ease }} className="max-w-md text-lg leading-relaxed text-paper/85">
                One connected, curated world — seven domains shaping how people live, learn, stay, shop, heal and thrive across the UAE.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.65, duration: 1, ease }} className="flex items-end gap-8">
                <Button href="#what">Explore Bloom World</Button>
                <div className="hidden flex-col items-center gap-3 md:flex">
                  <span className="label text-paper/60 [writing-mode:vertical-rl]">Scroll</span>
                  <span className="relative h-14 w-px overflow-hidden bg-paper/25">
                    <motion.span className="absolute inset-x-0 top-0 h-5 bg-paper" animate={{ y: [-20, 56] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }} />
                  </span>
                </div>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.9 }} className="label absolute right-6 top-36 hidden text-right text-paper/70 md:right-12 md:block">
              <p>
                {String(tick + 1).padStart(2, '0')} / {String(domains.length).padStart(2, '0')} domains
              </p>
              <span className="relative mt-1 block h-6 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.a
                    key={tick}
                    href={`#domain-${domains[tick].slug}`}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="block whitespace-nowrap font-serif text-base normal-case tracking-normal text-paper"
                  >
                    {domains[tick].name}
                  </motion.a>
                </AnimatePresence>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ======================= INTRO — editorial spread ======================= */

const statement = 'We are a master developer committed to curating premium communities that provide a high standard of living.'.split(' ')
const emphasis = new Set(['curating', 'premium', 'communities', 'living.'])

export function Intro() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.4'] })
  const imgX = useTransform(scrollYProgress, [0, 1], ['60%', '0%'])
  const imgR = useTransform(scrollYProgress, [0, 1], [8, -3])
  const ring = useTransform(scrollYProgress, [0, 1], [0, 180])

  return (
    <section id="intro" ref={ref} className="relative overflow-hidden px-6 py-32 md:px-12 md:py-48">
      <motion.svg style={{ rotate: ring }} viewBox="0 0 200 200" className="pointer-events-none absolute -left-24 top-24 size-72 text-sand/50 md:size-[28rem]">
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 6" />
      </motion.svg>

      <div className="relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel n="01">Who We Are</SectionLabel>
          <div className="mt-10 hidden space-y-2 text-sm text-mist lg:block">
            {['Overview', 'Our Story', 'Leadership Team'].map((s) => (
              <a key={s} href={s === 'Our Story' ? '#story' : '#intro'} className="link-line block w-fit">
                {s}
              </a>
            ))}
          </div>
        </div>
        <p className="font-serif text-[9vw] font-light leading-[1.05] tracking-[-0.02em] md:text-[4.6vw] lg:col-span-9">
          {statement.map((w, i) => (
            <Word key={i} w={w} i={i} progress={scrollYProgress} em={emphasis.has(w)} />
          ))}
        </p>
      </div>

      <div className="relative mt-24 grid items-end gap-10 lg:grid-cols-12">
        <motion.div style={{ x: imgX, rotate: imgR }} className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-stone lg:col-span-4 lg:col-start-2" data-cursor="view">
          <img src={introFamilyImg} alt="Family walking along a waterfront promenade in a Bloom community" loading="lazy" className="size-full object-cover grayscale transition-all duration-1000 hover:scale-105 hover:grayscale-0" />
        </motion.div>
        <div className="lg:col-span-5 lg:col-start-7">
          <p className="max-w-md text-lg leading-relaxed text-ink/70">
            From homes and schools to hotels, retail, healthcare and the services that keep it all running, Bloom shapes every layer of community life across Abu Dhabi and Dubai.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-ink/10 pt-8">
            <div>
              <p className="font-serif text-6xl font-light">
                <Counter to={7} />
              </p>
              <p className="label mt-2 text-mist">Connected domains</p>
            </div>
            <div>
              <p className="font-serif text-6xl font-light">
                <Counter to={2007} />
              </p>
              <p className="label mt-2 text-mist">Established</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Word({ w, i, progress, em }: { w: string; i: number; progress: ReturnType<typeof useScroll>['scrollYProgress']; em: boolean }) {
  const start = (i / statement.length) * 0.7
  const o = useTransform(progress, [start, start + 0.12], [0.12, 1])
  const s = useTransform(progress, [start, start + 0.15], [em ? 0.9 : 1, 1])
  return (
    <motion.span style={{ opacity: o, scale: s }} className={`mr-[0.25em] inline-block origin-bottom-left ${em ? 'text-deep' : ''}`}>
      {w}
    </motion.span>
  )
}

/* ======================= PROPERTIES — horizontal journey ======================= */

const statusTone: Record<string, string> = {
  Selling: 'bg-deep text-paper',
  'Under Construction': 'bg-paper/90 text-deep',
  Upcoming: 'bg-ink/70 text-paper',
  Completed: 'bg-paper/90 text-ink',
}

export function Properties() {
  const ref = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const [dist, setDist] = useState(0)
  const x = useTransform(smooth, (v) => -v * dist)
  const bar = useTransform(smooth, [0, 1], ['0%', '100%'])
  const [idx, setIdx] = useState(1)
  const [hover, setHover] = useState<number | null>(null)
  const count = properties.length

  // Distance the track travels so its last card ends flush with the right gutter
  useEffect(() => {
    const el = track.current
    if (!el) return
    // scrollWidth omits trailing padding on overflowing flex rows, so add it back
    const measure = () => setDist(Math.max(0, el.scrollWidth - el.clientWidth + parseFloat(getComputedStyle(el).paddingRight)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useMotionValueEvent(scrollYProgress, 'change', (v) => setIdx(Math.min(count, Math.floor(v * count) + 1)))

  return (
    <section id="properties" ref={ref} className="relative bg-paper md:h-[400vh]">
      <div className="flex flex-col overflow-hidden py-24 md:sticky md:top-0 md:h-screen md:pb-10 md:pt-28 xl:pb-24">
        {/* Header */}
        <div className="flex items-end justify-between gap-8 px-6 md:px-12">
          <div>
            <SectionLabel n="01.1">Real Estate · Properties</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.02] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.75rem)]">
              Communities <em className="text-deep">to belong to</em>
            </h2>
          </div>
          <div className="hidden shrink-0 text-right md:block">
            <p className="font-serif text-4xl font-light tabular-nums lg:text-5xl">
              {String(idx).padStart(2, '0')} <span className="text-mist">/ {String(count).padStart(2, '0')}</span>
            </p>
            <p className="label mt-2 text-mist">{properties[idx - 1].name}</p>
          </div>
        </div>

        {/* Track */}
        <div className="mt-10 h-[540px] min-h-0 md:mt-8 md:h-auto md:max-h-[720px] md:flex-1">
          <motion.div
            ref={track}
            style={{ x }}
            className="no-scrollbar flex h-full snap-x snap-mandatory gap-4 overflow-x-auto px-6 max-md:!transform-none md:gap-5 md:overflow-visible md:px-12"
            onPointerLeave={() => setHover(null)}
          >
            {properties.map((p, i) => (
              <motion.a
                key={p.name}
                href="#"
                data-cursor="view"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: (i % 4) * 0.07 }}
                className={`group flex h-full w-[78vw] shrink-0 snap-start flex-col transition-opacity duration-500 md:w-[clamp(290px,26vw,400px)] ${hover !== null && hover !== i ? 'md:opacity-55' : ''}`}
              >
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-[26px] bg-stone transition-transform duration-700 ease-bloom group-hover:-translate-y-1.5">
                  <img src={p.image} alt={`${p.name}, ${p.loc}`} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-bloom group-hover:scale-110" />
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/45 to-transparent" />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className={`label rounded-full px-3 py-1.5 backdrop-blur ${statusTone[p.status] ?? statusTone.Completed}`}>{p.status}</span>
                    <span className="font-serif text-sm italic text-paper">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="absolute bottom-4 right-4 flex size-12 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-500 group-hover:bg-deep group-hover:text-paper">
                    <Arrow />
                  </span>
                </div>
                <div className="h-[7.25rem] shrink-0 pt-5">
                  <p className="label truncate text-mist">
                    {p.loc} · {p.city}
                  </p>
                  <h3 className="mt-2 truncate font-serif text-[1.75rem] font-light leading-tight transition-colors duration-500 group-hover:text-deep">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink/60">{p.type}</p>
                </div>
              </motion.a>
            ))}

            <div className="flex h-full w-[78vw] shrink-0 snap-start flex-col md:w-[clamp(290px,26vw,400px)]">
              <div className="flex min-h-0 flex-1 flex-col justify-between rounded-[26px] bg-deep p-8 text-paper">
                <span className="label text-paper/70">Keep up to date</span>
                <div>
                  <p className="font-serif text-4xl font-light leading-tight">Construction Updates</p>
                  <p className="mt-4 text-paper/75">Follow the progress of every Bloom community as it takes shape.</p>
                </div>
                <div>
                  <Button>View updates</Button>
                </div>
              </div>
              <div className="h-[7.25rem] shrink-0" />
            </div>
          </motion.div>
        </div>

        {/* Progress */}
        <div className="mt-4 flex items-center gap-6 px-6 md:mt-2 md:px-12">
          <span className="relative hidden h-px flex-1 bg-ink/15 md:block">
            <motion.span style={{ width: bar }} className="absolute inset-y-0 left-0 bg-deep" />
          </span>
          <p className="label text-mist md:hidden">Swipe to explore →</p>
          <p className="label hidden text-mist md:block">Scroll to explore</p>
        </div>
      </div>
    </section>
  )
}

/* ======================= OUR STORY — horizontal timeline ======================= */

const story = [
  { year: '2007', title: 'Bloom is founded', copy: 'Bloom Holding is established in Abu Dhabi as a master developer with a vision for integrated community living.', image: story2007Img },
  { year: '2011', title: 'Brighton College Abu Dhabi', copy: 'Bloom Education opens Brighton College Abu Dhabi, bringing British independent schooling to the capital.', image: campusImg },
  { year: '2014', title: 'Bloom Gardens', copy: 'The first Bloom villa community is delivered, setting the standard for landscaped, family-centred living.', image: properties[2].image },
  { year: '2016', title: 'Brighton College Dubai', copy: 'The Brighton College family grows to Dubai, extending Bloom’s education footprint.', image: story2016Img },
  { year: '2018', title: 'Brighton College Al Ain', copy: 'A third campus opens in Al Ain, alongside continued growth across Bloom’s communities.', image: img('1541339907198-e08756dedf3f', 1000, 1200) },
  { year: '2022', title: 'Bloom Living', copy: 'Bloom launches Bloom Living in Zayed City — its largest integrated community to date.', image: properties[5].image },
  { year: '2024', title: 'Into Dubai', copy: 'Bloom Towers in Jumeirah Village Circle marks Bloom Properties’ expansion into Dubai.', image: story2024Img },
]

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  const x = useTransform(sp, [0, 1], ['0%', `-${((story.length - 1) / story.length) * 100}%`])
  const line = useTransform(sp, [0, 1], ['0%', '100%'])
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(story.length - 1, Math.round(v * (story.length - 1)))))

  return (
    <section id="story" ref={ref} className="relative bg-deep text-paper" style={{ height: `${story.length * 70}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden py-20">
        <div className="flex items-center justify-between px-6 md:px-12">
          <SectionLabel n="03" light>
            Our Story
          </SectionLabel>
          <p className="font-serif text-sm text-sand">Travelling through time</p>
        </div>

        <div className="relative mt-auto px-6 md:px-12">
          <p className="pointer-events-none absolute -top-8 right-6 whitespace-nowrap font-serif text-[26vw] font-light leading-none text-paper/[0.05] md:-top-16 md:text-[16vw]">
            <AnimatePresence mode="popLayout">
              <motion.span key={active} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0 }} transition={{ duration: 0.8, ease }} className="inline-block">
                {story[active].year}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        <div className="relative mt-auto overflow-hidden">
          <motion.div style={{ x, width: `${story.length * 100}%` }} className="flex">
            {story.map((s, i) => (
              <div key={s.year} className="grid w-full grid-cols-1 items-end gap-8 px-6 md:grid-cols-[minmax(0,420px)_1fr] md:gap-14 md:px-12" style={{ width: `${100 / story.length}%` }}>
                <motion.div
                  animate={{ clipPath: active === i ? 'inset(0% 0% 0% 0% round 24px)' : 'inset(20% 30% 20% 0% round 120px)', opacity: active === i ? 1 : 0.4 }}
                  transition={{ duration: 1, ease }}
                  className="aspect-[5/6] max-h-[46vh] overflow-hidden bg-ink"
                >
                  <img src={s.image} alt={s.title} loading="lazy" className="size-full object-cover" />
                </motion.div>
                <motion.div animate={{ opacity: active === i ? 1 : 0.2, y: active === i ? 0 : 30 }} transition={{ duration: 0.8, ease }} className="max-w-lg pb-4">
                  <p className="font-serif text-7xl font-light text-sand md:text-8xl">{s.year}</p>
                  <h3 className="mt-4 font-serif text-3xl font-light md:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-paper/65">{s.copy}</p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative mx-6 mt-12 md:mx-12">
          <div className="h-px bg-paper/15" />
          <motion.div style={{ width: line }} className="absolute left-0 top-0 h-px bg-sand" />
          <div className="absolute inset-x-0 -top-[5px] flex justify-between">
            {story.map((s, i) => (
              <div key={s.year} className="flex flex-col items-center gap-3">
                <span className={`size-[11px] rounded-full border transition-all duration-500 ${i <= active ? 'border-sand bg-sand' : 'border-paper/30 bg-deep'}`} />
                <span className={`font-serif text-xs transition-all duration-500 md:text-sm ${i === active ? 'text-paper' : 'text-paper/35'}`}>{s.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ======================= RECOGNITION ======================= */

const awards = [
  { year: '2024', name: 'Best Master Developer', body: 'Arabian Property Awards' },
  { year: '2023', name: 'Residential Project of the Year', body: 'Cityscape Awards' },
  { year: '2023', name: 'Excellence in Community Development', body: 'Middle East Real Estate Awards' },
  { year: '2022', name: 'Best Landscape Architecture', body: 'International Property Awards' },
]

export function Recognition() {
  const [h, setH] = useState<number | null>(null)
  const marquee = ['Recognition', 'Excellence', 'Community', 'Craft', 'Living']
  const skew = useVelocitySkew(10)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 })
  const base = useMotionValue(0)
  const dir = useRef(1)
  useAnimationFrame((_, dt) => {
    const v = vel.get() / 400
    if (v < -0.2) dir.current = -1
    else if (v > 0.2) dir.current = 1
    base.set((base.get() - dir.current * (dt / 1000) * (2 + Math.abs(v) * 3)) % 50)
  })
  const mx = useTransform(base, (v) => `${v > 0 ? v - 50 : v}%`)
  return (
    <section className="relative overflow-hidden bg-paper py-28 md:py-36">
      <div className="flex whitespace-nowrap">
        <motion.div className="flex shrink-0" style={{ x: mx, skewX: skew }}>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="px-8 font-serif text-[16vw] font-light leading-none text-ink/[0.07] md:text-[10vw]">
              {m} <span className="text-sand/60">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="-mt-16 grid gap-16 px-6 md:-mt-24 md:px-12 lg:grid-cols-12">
        <div className="relative lg:col-span-4">
          <SectionLabel n="04">Awards & Recognition</SectionLabel>
          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <p className="font-serif text-7xl font-light md:text-8xl">
                <Counter to={17} suffix="+" />
              </p>
              <p className="label mt-2 text-mist">Years of curating</p>
            </div>
            <div>
              <p className="font-serif text-7xl font-light md:text-8xl">
                <Counter to={3} />
              </p>
              <p className="label mt-2 text-mist">Brighton College campuses</p>
            </div>
          </div>
        </div>
        <ul className="relative lg:col-span-7 lg:col-start-6">
          {awards.map((a, i) => (
            <motion.li
              key={a.name}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease, delay: i * 0.1 }}
              onPointerEnter={() => setH(i)}
              onPointerLeave={() => setH(null)}
              className="relative grid grid-cols-[60px_1fr] items-baseline gap-4 overflow-hidden border-b border-ink/10 py-7 md:grid-cols-[80px_1fr_auto]"
            >
              <motion.span className="absolute inset-0 origin-left bg-stone" animate={{ scaleX: h === i ? 1 : 0 }} transition={{ duration: 0.6, ease }} />
              <span className="relative font-serif text-sm text-mist">{a.year}</span>
              <span className={`relative font-serif text-2xl font-light transition-transform duration-500 md:text-4xl ${h === i ? 'translate-x-3' : ''}`}>{a.name}</span>
              <span className="label relative col-start-2 text-mist md:col-start-3">{a.body}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ======================= E-SERVICES ======================= */

export function EServices() {
  const [a, setA] = useState(0)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 })
  const s = services[a]

  return (
    <section className="relative overflow-hidden bg-stone px-6 py-28 md:px-12 md:py-36">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel n="05">E-Services</SectionLabel>
          <h2 className="mt-6 font-serif text-5xl font-light leading-[1.05] tracking-[-0.02em] md:text-7xl">
            <LineReveal lines={['Your community,', <em className="text-deep">in your pocket</em>]} />
          </h2>
          <div className="mt-12 space-y-2">
            {services.map((sv, i) => (
              <button
                key={sv.name}
                onPointerEnter={() => setA(i)}
                onClick={() => setA(i)}
                className={`group flex w-full items-center justify-between rounded-[20px] px-6 py-5 text-left transition-all duration-500 ${a === i ? 'bg-paper shadow-[0_20px_50px_-30px_rgba(19,32,31,0.4)]' : 'hover:bg-paper/50'}`}
              >
                <span>
                  <span className="label text-mist">{sv.tag}</span>
                  <span className="mt-1 block font-serif text-2xl md:text-3xl">{sv.name}</span>
                  <AnimatePresence>
                    {a === i && (
                      <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden text-sm text-ink/60">
                        <span className="block pt-2">{sv.copy}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors ${a === i ? 'bg-ink text-paper' : 'border border-ink/20'}`}>
                  <Arrow />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="relative flex h-[560px] items-center justify-center [perspective:1200px]"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            mx.set((e.clientX - r.left) / r.width - 0.5)
            my.set((e.clientY - r.top) / r.height - 0.5)
          }}
          onPointerLeave={() => (mx.set(0), my.set(0))}
        >
          <motion.div animate={{ backgroundColor: s.tone, scale: [0.9, 1] }} transition={{ duration: 0.8, ease }} className="absolute size-[420px] rounded-full opacity-90" />
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 60, ease: 'linear' }} className="absolute size-[520px] rounded-full border border-dashed border-ink/20" />
          {[0, 1, 2].map((k) => (
            <motion.span key={k} className="absolute size-3 rounded-full bg-sand" animate={{ x: Math.cos(k * 2.1 + a) * 240, y: Math.sin(k * 2.1 + a) * 240 }} transition={{ duration: 1.2, ease }} />
          ))}

          <motion.div style={{ rotateX: rx, rotateY: ry }} animate={{ y: [0, -10, 0] }} transition={{ y: { repeat: Infinity, duration: 5, ease: 'easeInOut' } }} className="relative h-[500px] w-[250px] rounded-[42px] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
            <div className="relative size-full overflow-hidden rounded-[34px] bg-paper">
              <AnimatePresence mode="popLayout">
                <motion.div key={a} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-30%', opacity: 0 }} transition={{ duration: 0.7, ease }} className="absolute inset-0 flex flex-col">
                  <div className="relative h-[46%]" style={{ background: s.tone }}>
                    <img src={a === 0 ? properties[5].image : a === 1 ? domains[2].image : properties[0].image} alt="" className="size-full object-cover opacity-70 mix-blend-luminosity" />
                    <div className="absolute inset-x-4 top-6 flex justify-between text-[9px] text-paper">
                      <span>9:41</span>
                      <span className="tracking-[0.2em] uppercase">bloom</span>
                    </div>
                    <p className="absolute bottom-4 left-4 font-serif text-xl text-paper">{s.name.replace('Bloom ', '')}</p>
                  </div>
                  <div className="grid flex-1 grid-cols-2 gap-2 p-3">
                    {(a === 0 ? ['Amenities', 'Requests', 'Visitors', 'Events'] : a === 1 ? ['My Home', 'Payments', 'Schools', 'Offers'] : ['Inventory', 'Leads', 'Deals', 'Commission']).map((t, i) => (
                      <motion.div key={t} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.06 }} className="flex flex-col justify-between rounded-2xl bg-stone p-3">
                        <span className="size-5 rounded-full" style={{ background: s.tone, opacity: 0.8 - i * 0.12 }} />
                        <span className="text-[10px] text-ink">{t}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
          <div className="absolute bottom-0 flex gap-3">
            <Magnetic>
              <a href="#" className="label block rounded-full bg-ink px-5 py-3 text-paper">App Store</a>
            </Magnetic>
            <Magnetic>
              <a href="#" className="label block rounded-full border border-ink/30 px-5 py-3">Google Play</a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ======================= MEDIA CENTRE ======================= */

const news = [
  { cat: 'Press Release', date: 'Sep 2026', title: 'Bloom Holding progresses construction across Bloom Living, Zayed City', image: properties[4].image },
  { cat: 'Education', date: 'Aug 2026', title: 'Brighton College campuses welcome a new academic year', image: domains[1].image },
  { cat: 'Properties', date: 'Jul 2026', title: 'Bloom Towers welcomes residents in Jumeirah Village Circle', image: properties[0].image },
  { cat: 'Community', date: 'Jun 2026', title: 'Bloom Landscape unveils new parks and green corridors', image: domains[6].image },
]

export function Media() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const [f, ...rest] = news
  return (
    <section id="media" ref={ref} className="bg-paper px-6 py-28 md:px-12 md:py-36">
      <div className="flex items-end justify-between">
        <div>
          <SectionLabel n="06">Media Centre</SectionLabel>
          <h2 className="mt-6 font-serif text-5xl font-light tracking-[-0.02em] md:text-7xl">
            <LineReveal lines={['Latest from Bloom']} />
          </h2>
        </div>
        <a href="#" className="group label hidden items-center gap-3 md:flex">
          <RollText>All news</RollText> <Arrow />
        </a>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <a href="#" data-cursor="view" className="group lg:col-span-7">
          <motion.div
            initial={{ clipPath: 'inset(8% 8% 8% 8% round 200px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1.4, ease }}
            className="relative aspect-[4/3] overflow-hidden bg-stone"
          >
            <motion.img style={{ y, scale: 1.18 }} src={f.image} alt={f.title} loading="lazy" className="size-full object-cover transition-[object-position] duration-1000 group-hover:[object-position:30%_50%]" />
          </motion.div>
          <div className="mt-6 flex gap-4 overflow-hidden">
            <motion.span initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 0.4 }} className="label text-deep">
              {f.cat}
            </motion.span>
            <span className="label text-mist">{f.date}</span>
          </div>
          <h3 className="mt-3 max-w-2xl font-serif text-3xl font-light leading-tight md:text-4xl">{f.title}</h3>
        </a>

        <div className="flex flex-col lg:col-span-5">
          {rest.map((n, i) => (
            <motion.a
              href="#"
              key={n.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              className="group grid grid-cols-[120px_1fr] gap-5 border-b border-ink/10 py-6 first:pt-0 md:grid-cols-[160px_1fr]"
            >
              <div className="aspect-square overflow-hidden rounded-[18px] bg-stone">
                <img src={n.image} alt="" loading="lazy" className="size-full scale-110 object-cover transition-transform duration-1000 ease-bloom group-hover:scale-125 group-hover:rotate-2" />
              </div>
              <div className="flex flex-col">
                <div className="flex gap-3 overflow-hidden">
                  <span className="label -translate-x-2 text-deep opacity-60 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">{n.cat}</span>
                  <span className="label text-mist">{n.date}</span>
                </div>
                <h4 className="mt-2 font-serif text-xl leading-snug md:text-2xl">{n.title}</h4>
                <span className="mt-auto flex items-center gap-2 pt-3 text-sm text-mist group-hover:text-ink">
                  Read <Arrow />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ======================= FOOTER ======================= */

export function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])
  const sc = useTransform(scrollYProgress, [0, 1], [0.85, 1])
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const cols = [
    { h: 'What We Do', l: domains.map((d) => d.name) },
    { h: 'Communities', l: ['Jumeirah Village Circle', 'Al Bateen, Marina', 'Eastern Mangrove Corniche', 'Saadiyat Island', 'Zayed City'] },
    { h: 'E-Services', l: ['Bloom Community App', 'Bloom Super App', 'Bloom Partners App'] },
    { h: 'Bloom', l: ['Contact', 'Construction Updates', 'Become a Partner', 'Careers', 'Media Centre'] },
  ]

  return (
    <footer id="footer" ref={ref} className="relative overflow-hidden rounded-t-[36px] bg-ink px-6 pt-24 text-paper md:px-12">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-4xl font-light leading-tight md:text-5xl">
            Let’s curate <em className="text-sand">your</em> next chapter.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email) setSent(true)
            }}
            className="mt-10 flex items-center border-b border-paper/25 pb-3"
          >
            <label htmlFor="nl" className="sr-only">
              Email
            </label>
            <input id="nl" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Subscribe to our newsletter" className="flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-paper/40" />
            <button className="group label flex items-center gap-2 text-sand">{sent ? 'Thank you' : <>Subscribe <Arrow /></>}</button>
          </form>
          <div className="mt-10 flex gap-3">
            {['Instagram', 'LinkedIn', 'X', 'YouTube', 'Facebook'].map((s) => (
              <Magnetic key={s} strength={0.5}>
                <a href="#" aria-label={s} className="label flex size-11 items-center justify-center rounded-full border border-paper/20 !text-[10px] transition-colors hover:bg-paper hover:text-ink">
                  {s.slice(0, 2)}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-7">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="label mb-5 text-sand">{c.h}</p>
              <ul className="space-y-3 text-sm text-paper/65">
                {c.l.map((l) => (
                  <li key={l}>
                    <a href="#" className="link-line hover:text-paper">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <motion.div style={{ x, scale: sc }} className="mt-20 origin-bottom-left select-none pb-6 text-paper">
        <motion.div whileHover={{ scaleY: 1.08, skewX: -4 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 260, damping: 9 }} className="origin-bottom">
          <Logo className="w-full text-paper [&>svg]:!h-auto [&>svg]:!w-full" />
        </motion.div>
      </motion.div>

      <div className="flex flex-col gap-4 border-t border-paper/10 py-8 text-xs text-paper/45 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Bloom Holding. All rights reserved.</p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Sitemap'].map((l) => (
            <a key={l} href="#" className="link-line">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
