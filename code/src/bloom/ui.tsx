import { useEffect, useRef, useState, type ReactNode } from 'react'
import logoSvg from '../assets/bloom-logo.svg?raw'
import realEstateImg from '../assets/world/real-estate.jpg'
import educationImg from '../assets/world/education.jpg'
import hospitalityImg from '../assets/world/hospitality.jpg'
import retailImg from '../assets/world/retail.jpg'
import healthcareImg from '../assets/world/healthcare.jpg'
import facilitiesImg from '../assets/world/facilities-management.jpg'
import landscapingImg from '../assets/world/landscaping.jpg'
import sustainabilityImg from '../assets/world/sustainability.jpg'
import bloomTowersImg from '../assets/world/bloom-towers.jpg'
import bloomGardensImg from '../assets/world/bloom-gardens.jpg'
import sohoSquareImg from '../assets/world/soho-square.jpg'
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'

export const img = (id: string, w = 1600, h = 1100) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=75`

export const ease = [0.22, 1, 0.36, 1] as const

/* ---------- Data (from bloomholding.com) ---------- */

export type Domain = {
  slug: string
  name: string
  /** Playful verb used by the domain navigator: "I want to …" */
  verb: string
  brand: string
  copy: string
  points: string[]
  image: string
  href: string
  stat?: { v: number; k: string }
}

/** The eight domains of Bloom World — copy is sample text pending final Bloom copy */
export const domains: Domain[] = [
  {
    slug: 'real-estate',
    name: 'Real Estate',
    verb: 'Live',
    brand: 'Bloom Properties',
    copy: 'Integrated residential and mixed-use communities across Abu Dhabi and Dubai, designed around the way people truly live.',
    points: ['Villas, townhouses & residences', 'Master-planned, amenity-rich', 'Abu Dhabi and Dubai'],
    image: realEstateImg,
    href: '#properties',
    stat: { v: 8, k: 'Signature communities' },
  },
  {
    slug: 'education',
    name: 'Education',
    verb: 'Learn',
    brand: 'Bloom Education',
    copy: 'World-class British education through the Brighton College family, nurturing curious, confident young people.',
    points: ['Brighton College Abu Dhabi', 'Brighton College Dubai', 'Brighton College Al Ain'],
    image: educationImg,
    href: '#',
    stat: { v: 3, k: 'Brighton College campuses' },
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    verb: 'Stay',
    brand: 'Bloom Hospitality',
    copy: 'Hotels, branded residences and leisure destinations that extend the Bloom standard of living to every guest.',
    points: ['Hotels & branded living', 'Leisure destinations', 'Signature dining'],
    image: hospitalityImg,
    href: '#',
  },
  {
    slug: 'retail',
    name: 'Retail',
    verb: 'Shop',
    brand: 'Bloom Retail',
    copy: 'Neighbourhood promenades and community centres that bring everyday essentials, cafés and boutiques close to home.',
    points: ['Community retail centres', 'Shaded promenades', 'Everyday convenience'],
    image: retailImg,
    href: '#',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    verb: 'Heal',
    brand: 'Bloom Healthcare',
    copy: 'Calm, accessible care within reach of every Bloom community, from family medicine to everyday wellbeing.',
    points: ['Community clinics', 'Family & preventive care', 'Wellbeing programmes'],
    image: healthcareImg,
    href: '#',
  },
  {
    slug: 'facilities-management',
    name: 'Facilities Management',
    verb: 'Rest easy',
    brand: 'Bloom Facilities Management',
    copy: 'Integrated facilities and community management that keeps every home, amenity and shared space performing beautifully.',
    points: ['Integrated facilities services', 'Community management', 'Round-the-clock resident care'],
    image: facilitiesImg,
    href: '#',
  },
  {
    slug: 'landscaping',
    name: 'Landscaping',
    verb: 'Breathe',
    brand: 'Bloom Landscape',
    copy: 'Designing, building and maintaining the parks, gardens and public realm that give every Bloom community its sense of calm.',
    points: ['Parks & public realm', 'Design, build & maintain', 'Native, water-wise planting'],
    image: landscapingImg,
    href: '#',
  },
  {
    slug: 'sustainability',
    name: 'Sustainability and Community Services',
    verb: 'Belong',
    brand: 'Bloom Landscape',
    copy: 'A longer description, the length Marketing might reasonably enter: services that look after the parks, streets and shared spaces of every community, every day of the year.',
    points: ['Streets & shared spaces', 'Resource & recycling programmes', 'Community events & outreach'],
    image: sustainabilityImg,
    href: '#',
  },
]

export const properties = [
  { name: 'Bloom Towers', loc: 'Jumeirah Village Circle', city: 'Dubai', type: 'Apartments', status: 'Completed', image: bloomTowersImg },
  { name: 'Bloom Marina', loc: 'Al Bateen, Marina', city: 'Abu Dhabi', type: 'Villas & Townhouses', status: 'Completed', image: img('1600596542815-ffad4c1539a9', 1200, 1500) },
  { name: 'Bloom Gardens', loc: 'Al Salam Street', city: 'Abu Dhabi', type: 'Villas', status: 'Completed', image: bloomGardensImg },
  { name: 'Bloom Central', loc: 'Al Tibbiya', city: 'Abu Dhabi', type: 'Mixed-use', status: 'Completed', image: img('1600607687939-ce8a6c25118c', 1200, 1500) },
  { name: 'Faya at Bloom Living', loc: 'Zayed City', city: 'Abu Dhabi', type: 'Villas & Townhouses', status: 'Under Construction', image: img('1600210492486-724fe5c67fb0', 1200, 1500) },
  { name: 'Bloom Living', loc: 'Zayed City', city: 'Abu Dhabi', type: 'Community', status: 'Selling', image: img('1512917774080-9991f1c4c750', 1200, 1500) },
  { name: 'Soho Square', loc: 'Saadiyat Island', city: 'Abu Dhabi', type: 'Apartments', status: 'Completed', image: sohoSquareImg },
  { name: 'Bloom Mangrove', loc: 'Eastern Mangrove Corniche', city: 'Abu Dhabi', type: 'Waterfront Residences', status: 'Upcoming', image: img('1560448204-e02f11c3d0e2', 1200, 1500) },
]

export const services = [
  { name: 'Bloom Community App', tag: 'Residents', copy: 'Book amenities, raise service requests and stay connected with your neighbourhood.', tone: '#922a22' },
  { name: 'Bloom Super App', tag: 'Everyone', copy: 'One place for your Bloom home, payments, education and lifestyle services.', tone: '#141414' },
  { name: 'Bloom Partners App', tag: 'Brokers & partners', copy: 'Live inventory, registrations and commissions for Bloom’s partner network.', tone: '#6e1f19' },
]

/* ---------- Logo ---------- */

/** Official Bloom wordmark (from bloomholding.com), inherits currentColor */
export function Logo({ className = '' }: { className?: string }) {
  return <span role="img" aria-label="Bloom" className={`inline-block [&>svg]:block [&>svg]:h-full [&>svg]:w-auto ${className}`} dangerouslySetInnerHTML={{ __html: logoSvg }} />
}

/* ---------- Cursor ---------- */

export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [state, setState] = useState<{ kind: string; label?: string }>({ kind: 'default' })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    setEnabled(fine)
    if (!fine) return
    document.body.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      if (!t) return setState({ kind: 'default' })
      setState({ kind: t.dataset.cursor ?? 'cta', label: t.dataset.cursorLabel })
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-cursor')
    }
  }, [x, y])

  if (!enabled) return null
  const size = state.kind === 'view' ? 96 : state.kind === 'project' ? 120 : state.kind === 'cta' ? 44 : state.kind === 'menu' ? 64 : 10
  const filled = state.kind === 'view' || state.kind === 'project'
  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: sx, y: sy }}>
      <motion.div
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full text-center ${
          filled ? 'bg-paper/90 text-ink backdrop-blur-sm' : state.kind === 'default' ? 'bg-ink ring-[1.5px] ring-paper/80' : 'border border-ink/60 bg-sand/10'
        }`}
      >
        {filled && (
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="label px-3 leading-tight !tracking-[0.16em]">
            {state.kind === 'project' ? state.label : 'View'}
          </motion.span>
        )}
        {state.kind === 'menu' && <span className="label !text-[9px]">Open</span>}
      </motion.div>
    </motion.div>
  )
}

/* ---------- Magnetic ---------- */

export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 14, mass: 0.5 })
  const y = useSpring(0, { stiffness: 200, damping: 14, mass: 0.5 })
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Buttons & arrows ---------- */

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-flex size-4 overflow-hidden ${className}`} aria-hidden>
      {[0, 1].map((i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          className={`absolute inset-0 size-4 transition-transform duration-500 ease-bloom ${
            i === 0 ? 'group-hover:translate-x-full group-hover:-translate-y-full' : '-translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0'
          }`}
        >
          <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      ))}
    </span>
  )
}

export function Button({ children, dark = false, href = '#', className = '' }: { children: ReactNode; dark?: boolean; href?: string; className?: string }) {
  return (
    <Magnetic>
      <a
        href={href}
        className={`group relative inline-flex items-center gap-4 overflow-hidden rounded-full border px-7 py-4 text-[13px] tracking-[0.14em] uppercase transition-colors duration-500 ${
          dark ? 'border-ink bg-ink text-paper' : 'border-current'
        } ${className}`}
      >
        <span className={`absolute inset-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500 ease-bloom group-hover:scale-y-100 ${dark ? 'bg-sand' : 'bg-paper'}`} />
        <span className="relative transition-colors duration-500 group-hover:text-ink">{typeof children === 'string' ? <RollText>{children}</RollText> : children}</span>
        <Arrow className={`relative ${dark ? 'group-hover:text-ink' : 'group-hover:text-ink'}`} />
      </a>
    </Magnetic>
  )
}

export function SectionLabel({ n, children, light = false }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`label flex items-center gap-4 ${light ? 'text-paper/60' : 'text-mist'}`}>
      <span className="font-serif text-sm tracking-normal normal-case">{n}</span>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-px w-12 origin-left bg-current" />
      {children}
    </div>
  )
}

/** Marks placeholder content that still needs final Bloom copy and photography */
export function SampleChip({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-dashed px-4 py-1.5 text-[12px] tracking-[0.02em] ${light ? 'border-paper/25 text-paper/70' : 'border-ink/25 text-ink/55'}`}>
      Sample copy and temporary image
    </span>
  )
}

/* ---------- Text reveals ---------- */

export function LineReveal({ lines, className = '', delay = 0, stagger = 0.1, once = true }: { lines: ReactNode[]; className?: string; delay?: number; stagger?: number; once?: boolean }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pt-[0.04em]">
          <motion.span
            className="block"
            initial={{ y: '110%', rotate: 2 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once, margin: '-10%' }}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Counter({ to, suffix = '', className = '' }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  // Trim only top and bottom: a horizontal inset would skip numbers near the page edges
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2.2, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  // Years (e.g. 2007) read better without a thousands separator
  const text = to >= 1900 && to <= 2100 ? String(value) : value.toLocaleString()
  return (
    <span ref={ref} className={className}>
      {text + suffix}
    </span>
  )
}

/* ---------- Playful primitives ---------- */

/** Letters roll up one after another when the parent `.group` is hovered */
export function RollText({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`} aria-label={children}>
      {children.split('').map((c, i) => (
        <span key={i} aria-hidden className="relative inline-block transition-transform duration-500 ease-bloom group-hover:-translate-y-full" style={{ transitionDelay: `${i * 18}ms` }}>
          <span className="inline-block">{c === ' ' ? ' ' : c}</span>
          <span className="absolute left-0 top-full inline-block">{c === ' ' ? ' ' : c}</span>
        </span>
      ))}
    </span>
  )
}

/** Big headline whose letters spring away from the cursor */
export function BouncyWord({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`inline-flex ${className}`} aria-label={children}>
      {children.split('').map((c, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          whileHover={{ y: '-0.12em', rotate: i % 2 ? 6 : -6, scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </span>
  )
}

/** Skews children with scroll velocity — content leans into the motion */
export function useVelocitySkew(max = 6) {
  const { scrollY } = useScroll()
  const v = useVelocity(scrollY)
  const sv = useSpring(v, { stiffness: 200, damping: 40 })
  return useTransform(sv, [-2500, 0, 2500], [max, 0, -max], { clamp: true })
}
