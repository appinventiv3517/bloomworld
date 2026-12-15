import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { Cursor } from './bloom/ui'
import { Header, Loader, Menu, useTransitionNav } from './bloom/chrome'
import { EServices, Footer, Hero, Intro, Media, Properties, Recognition, Story } from './bloom/sections'
import { DomainChapter, DomainIndex } from './bloom/domains'
import { domains } from './bloom/ui'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)
  const [menu, setMenu] = useState(false)
  const [lang, setLang] = useState('EN')
  const { go, overlay } = useTransitionNav()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const done = useCallback(() => setLoading(false), [])
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1900)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = loading || menu ? 'hidden' : ''
  }, [loading, menu])

  return (
    <MotionConfig reducedMotion="user">
      {loading && <Loader onDone={done} />}
      {overlay}
      <Cursor />
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[110] h-[2px] origin-left bg-sand" />
      <Header ready={ready} onMenu={() => setMenu(true)} go={go} lang={lang} setLang={setLang} />
      <Menu open={menu} onClose={() => setMenu(false)} go={go} />
      <main>
        <Hero ready={ready} />
        <Intro />
        <DomainIndex />
        {domains.map((d, i) =>
          i === 0 ? (
            // Real Estate carries the property journey
            <div key={d.slug}>
              <DomainChapter i={0} />
              <Properties />
            </div>
          ) : (
            <DomainChapter key={d.slug} i={i} />
          ),
        )}
        <Story />
        <Recognition />
        <EServices />
        <Media />
      </main>
      <Footer />
    </MotionConfig>
  )
}
