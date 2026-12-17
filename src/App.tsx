import { AnimatePresence, animate, motion, useInView, useIsPresent, useReducedMotion } from 'framer-motion'
import { Aperture, ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Clapperboard, Focus, Menu, Play, ScanLine, VolumeX, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { content as c } from './content'

type Media = { title: string; note: string; image: string; video?: string }
const themes = [
  { id: 'midnight', label: 'Midnight Neon', dot: '#9b69ff' },
  { id: 'sunset', label: 'Sunset Cinema', dot: '#ff7a1a' },
  { id: 'mint', label: 'Mint Pop', dot: '#c6f432' },
]
const heroReels: Media[] = [c.hero.feature, c.projects[0], c.projects[4], c.projects[5]]
const wrap = 'mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-14'
const tiny = 'font-mono text-sm uppercase tracking-[.15em]'
const sub = 'text-[var(--muted)]'
const outline = 'border border-[var(--line)] bg-[var(--glass)] hover:border-[var(--signal)]'
const pill = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors'
const primary = `${pill} bg-[var(--signal)] text-[var(--on-signal)] hover:bg-[var(--text)] hover:text-[var(--bg)]`
const heading = 'font-display text-[clamp(2.8rem,7vw,6.1rem)] font-bold leading-[.91] tracking-[-.075em]'

function stored(key: string, fallback: string) {
  try { return localStorage.getItem(key) ?? fallback } catch { return fallback }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* optional preference */ }
}
function Brand() {
  return <span className="inline-flex items-center gap-2.5 font-display text-[23px] font-bold tracking-[-.07em]"><Aperture size={24} strokeWidth={1.9} className="text-[var(--signal)]" />{c.logo}</span>
}
function Tag({ children }: { children: React.ReactNode }) {
  return <p className={`${tiny} flex items-center gap-2.5 text-[var(--signal)]`}><span aria-hidden className="size-[7px] rounded-full bg-current shadow-[0_0_12px_currentColor]" />{children}</p>
}
function Photo({ item, className = '' }: { item: Media; className?: string }) {
  const [broken, setBroken] = useState(false)
  return broken
    ? <span role="img" aria-label={`${item.title}: image unavailable`} className={`grid place-items-center bg-[var(--surface)] px-4 text-center text-sm text-[var(--text)] ${className}`}><span><Focus className="mx-auto mb-2" />{item.title}<br />Image unavailable</span></span>
    : <img src={item.image} alt={item.title} draggable={false} onError={() => setBroken(true)} className={`object-cover ${className}`} />
}
function Video({ item, active, loop = false, onEnded, onState }: { item: Media; active: boolean; loop?: boolean; onEnded?: () => void; onState?: (playing: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const present = useIsPresent()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (active && present && !failed) void el.play().catch(() => { if (present) onState?.(false) })
    else el.pause()
  }, [active, failed, onState, present])
  if (!item.video || failed) return null
  return <video ref={ref} src={item.video} muted playsInline loop={loop} preload="none" aria-hidden className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity ${ready ? 'opacity-100' : 'opacity-0'}`} onPlaying={() => { setReady(true); if (present) onState?.(true) }} onPause={() => { if (present) onState?.(false) }} onEnded={present ? onEnded : undefined} onError={() => { setFailed(true); if (present) onState?.(false) }} />
}

function Intro({ leaving, enter, reduce }: { leaving: boolean; enter: (sound: boolean) => void; reduce: boolean }) {
  const lens = useRef<HTMLButtonElement>(null)
  useEffect(() => { lens.current?.focus() }, [])
  return <section aria-label="Studio introduction" className="fixed inset-0 z-50 isolate overflow-y-auto bg-[#0b0b14] text-[#f5f5ff] [--signal:#ff65ad]">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <img src={c.hero.feature.image} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover object-[center_38%] opacity-30 sm:w-[65%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b14_12%,#0b0b14e8_44%,#0b0b1480_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_73%_50%,#6c27895c,transparent_56%)]" />
      <div className="absolute inset-0 opacity-[.18] [background-image:linear-gradient(#a281d539_1px,transparent_1px),linear-gradient(90deg,#a281d539_1px,transparent_1px)] [background-size:64px_64px]" />
    </div>
    <div className={`${wrap} relative flex min-h-[100svh] flex-col`}>
      <div className="flex min-h-20 items-center justify-between gap-4 border-b border-white/15"><Brand /><button type="button" onClick={() => enter(false)} className={`${pill} border border-white/25 hover:border-white`}>Skip intro <ArrowUpRight size={16} /></button></div>
      <div className="grid flex-1 items-center gap-7 py-9 sm:py-12 lg:grid-cols-[1fr_1fr]">
        <div className="relative z-10">
          <Tag>{c.intro.label}</Tag>
          <h1 className="mt-4 font-display text-[clamp(4.2rem,12vw,11rem)] font-bold leading-[.77] tracking-[-.1em]">{c.intro.title[0]}<br /><span className="bg-linear-to-r from-[#f8a0d0] via-[#dc9cff] to-[#ac86ff] bg-clip-text text-transparent">{c.intro.title[1]}</span></h1>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[#d7d0e4] sm:mt-8">Reels, brand shoots & social media.<br />Made to stop the scroll.</p>
        </div>
        <div className="relative grid min-h-0 place-items-center text-center lg:py-8">
          <div aria-hidden className="pointer-events-none absolute inset-4 hidden border border-white/15 sm:block"><span className="absolute -left-px -top-px size-5 border-l border-t border-[#e9b7ff]" /><span className="absolute -bottom-px -right-px size-5 border-b border-r border-[#e9b7ff]" /><span className={`${tiny} absolute right-3 top-3 text-[#e0cfe9]`}>9:16 / STUDIO</span></div>
          <button ref={lens} type="button" onClick={() => enter(true)} className="group relative z-10 grid justify-items-center gap-4 rounded-[24px] px-4 py-2 sm:gap-6">
            <span className="relative grid size-[min(57vw,260px)] place-items-center rounded-full border border-[#ad76ed]/65 bg-[#151021] shadow-[0_0_85px_#a954ff45,inset_0_0_28px_#b77aff55] sm:size-[min(50vw,330px)]">
              <span className="absolute inset-[-8px] rounded-full border border-[#c285ff]/50 motion-safe:animate-[lens-pulse_2.7s_ease-out_infinite]" />
              <span className="absolute inset-[5%] rounded-full border border-dashed border-[#c9a1f5]/55" />
              <svg aria-hidden viewBox="0 0 240 240" className="size-[88%] overflow-visible transition-transform duration-500 group-hover:rotate-6">
                <defs>
                  <radialGradient id="glass"><stop stopColor="#40246b" /><stop offset=".52" stopColor="#190e28" /><stop offset="1" stopColor="#080711" /></radialGradient>
                  <linearGradient id="blade" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#725099" /><stop offset=".48" stopColor="#402956" /><stop offset="1" stopColor="#1e152c" /></linearGradient>
                </defs>
                <circle cx="120" cy="120" r="115" fill="url(#glass)" stroke="#af82d6" strokeOpacity=".55" />
                {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 120 120)`}><motion.path d="M120 15 A105 105 0 0 1 194.25 45.75 L137 84 L106 84 L65 31 A105 105 0 0 1 120 15Z" fill="url(#blade)" stroke="#bb9be4" strokeOpacity=".6" animate={leaving ? { y: reduce ? 0 : -175, opacity: 0 } : { y: 0, opacity: 1 }} transition={{ duration: reduce ? 0 : .48, ease: [0.55, 0, 0.75, 0.2] }} /></g>)}
                <circle cx="120" cy="120" r="24" fill="none" stroke="#c392fb" strokeOpacity=".25" />
                <circle cx="120" cy="120" r="13" fill="#28123f" stroke="#e2bfff" strokeOpacity=".6" />
                <circle cx="117" cy="116" r="3" fill="#e8bfff" />
              </svg>
            </span>
            <span className={`${tiny} flex min-h-8 items-center gap-2 text-[#f5e8ff]`}><span className="size-2 rounded-full bg-[#ff415d] shadow-[0_0_12px_#ff415d] motion-safe:animate-pulse" /><span className="text-[#ff889a]">REC</span><span aria-hidden className="text-[#c1a6d6]">/</span>{c.intro.prompt}</span>
          </button>
        </div>
      </div>
      <div className={`${tiny} flex min-h-14 flex-wrap items-center justify-between gap-2 border-t border-white/15 text-[#d7c9e5]`}><span>INDEPENDENT CREATOR</span><span>SHOWREEL / VOL. 01</span></div>
    </div>
    {leaving && !reduce && <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-10 bg-white" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: .4, ease: 'easeOut' }} />}
  </section>
}

function Hero({ active, reduce, visible, open }: { active: boolean; reduce: boolean; visible: boolean; open: (m: Media) => void }) {
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, { amount: .18 })
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const item = heroReels[index]
  const live = active && inView && visible && !reduce
  const next = useCallback(() => { setPlaying(false); setIndex(i => (i + 1) % heroReels.length) }, [])
  useEffect(() => {
    if (!live || playing) return
    const timer = window.setTimeout(next, 6500)
    return () => window.clearTimeout(timer)
  }, [live, playing, next, index])
  return <section id="top" ref={section} className="relative isolate overflow-hidden" onPointerMove={e => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }}>
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(ellipse_at_79%_42%,var(--hero-glow),transparent_48%),radial-gradient(320px_circle_at_var(--mx,15%)_var(--my,40%),var(--cursor-glow),transparent_100%)]" />
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(90deg,transparent,#000)]" />
    <div className={`${wrap} grid items-center gap-9 pb-12 pt-10 sm:pb-16 sm:pt-16 lg:min-h-[660px] lg:grid-cols-[1.28fr_.92fr] lg:gap-4 lg:pb-18 lg:pt-17`}>
      <div className="relative z-10">
        <Tag>{c.hero.eyebrow}</Tag>
        <h1 aria-label={c.hero.lines.join(' ')} className="mt-6 font-display text-[clamp(2.55rem,10.4vw,7.05rem)] font-bold leading-[.91] tracking-[-.085em] sm:text-[clamp(3.85rem,9.4vw,7.05rem)] lg:text-[clamp(4.3rem,7.55vw,7.05rem)]">
          {c.hero.lines.map((line, i) => <span aria-hidden key={line} className={`block whitespace-nowrap ${i === 3 ? 'text-[var(--headline)]' : ''}`}>{line.split(' ').map((word, j) => <span key={word} className="inline-block overflow-hidden pb-[.11em] align-top -mb-[.11em]"><motion.span className="inline-block" initial={false} animate={active || reduce ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }} transition={reduce ? { duration: 0 } : { duration: .57, delay: active ? .04 + i * .10 + j * .07 : 0, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>{' '}</span>).reduce<React.ReactNode[]>((acc, word, j) => [...acc, j ? ' ' : null, word], [])}</span>)}
        </h1>
        <p className={`mt-6 max-w-[385px] text-base leading-[1.7] ${sub}`}>{c.hero.description}</p>
        <div className="mt-7 flex flex-wrap gap-3"><a className={primary} href="#work">{c.hero.primary}<ArrowDownRight size={17} /></a><a className={`${pill} ${outline}`} href="#contact">{c.hero.secondary}<ArrowUpRight size={16} /></a></div>
      </div>
      <div className="relative mx-auto w-full max-w-[455px] pt-3 lg:pt-0">
        <div aria-hidden className={`${tiny} absolute left-0 top-10 hidden items-center gap-2 text-[var(--muted)] sm:flex`}><Focus size={16} /> 9:16</div>
        <div aria-hidden className="absolute right-[2%] top-[18%] hidden text-[var(--muted)] sm:block">✦</div>
        <div className="relative mx-auto w-[67%] max-w-[278px]">
          <div aria-hidden className="absolute inset-0 origin-bottom-right rotate-[13deg] scale-[.94] overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] shadow-2xl"><Photo key={heroReels[(index + 2) % heroReels.length].title} item={heroReels[(index + 2) % heroReels.length]} className="size-full opacity-30" /></div>
          <div aria-hidden className="absolute inset-0 origin-bottom-left -rotate-[10deg] scale-[.96] overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] shadow-2xl"><Photo key={heroReels[(index + 1) % heroReels.length].title} item={heroReels[(index + 1) % heroReels.length]} className="size-full opacity-55" /></div>
          <div className="relative isolate aspect-[9/16] overflow-hidden rounded-[24px] border border-white/35 bg-[#1b1326] shadow-[0_20px_70px_#0008]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div key={item.title} className="absolute inset-0" initial={reduce ? false : { y: '100%' }} animate={{ y: 0 }} exit={reduce ? { opacity: 0 } : { y: '-100%' }} transition={{ duration: reduce ? 0 : .56, ease: [0.65, 0, 0.25, 1] }}>
                <Photo item={item} className="size-full" />
                <Video item={item} active={live} onEnded={next} onState={setPlaying} />
              </motion.div>
            </AnimatePresence>
            <button type="button" className="group absolute inset-0 flex flex-col justify-between bg-[linear-gradient(#100817aa,transparent_28%,transparent_56%,#090611ee)] p-4 text-left text-white focus-visible:outline-offset-[-5px]" aria-label={`Open ${item.title}`} onClick={() => open(item)}>
              <span className={`${tiny} flex w-full items-center justify-between`}><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#ff658e]" /> REC</span><ScanLine size={18} /></span>
              <span className="flex w-full items-end justify-between gap-2"><span><span className={`${tiny} block text-[#f1c9ee]`}>STUDIO REEL</span><span className="mt-1 block font-display text-[clamp(1.15rem,3vw,1.65rem)] font-bold leading-tight">{item.title}</span></span><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-black/30 transition group-hover:bg-white group-hover:text-black"><Play size={16} fill="currentColor" /></span></span>
            </button>
          </div>
          <button type="button" onClick={next} aria-label="Next hero reel" className={`${tiny} group relative mx-auto mt-3 flex min-h-11 items-center gap-2 rounded-full px-3 ${sub} hover:text-[var(--text)]`}><span className="text-[var(--signal)]">0{index + 1}</span><span className="h-px w-8 bg-current opacity-50" />0{heroReels.length}<ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" /></button>
        </div>
      </div>
    </div>
  </section>
}

function Marquee() {
  return <div className="overflow-hidden border-y border-[var(--line)] bg-[var(--glass)] py-3.5">
    <span className="sr-only">{c.keywords.join(' • ')}</span>
    <div aria-hidden className="flex w-max motion-safe:animate-[ticker_30s_linear_infinite]">
      {[0, 1, 2, 3].map(group => <div key={group} className="flex shrink-0 items-center">{c.keywords.map(word => <span key={word} className={`${tiny} flex shrink-0 items-center gap-6 pl-6 font-semibold sm:gap-12 sm:pl-12`}>{word}<span className="text-[var(--signal)]">✦</span></span>)}</div>)}
    </div>
  </div>
}

const tileSizes = ['md:col-span-2 md:row-span-2', 'md:col-span-2', 'md:col-span-2', '', '', 'md:col-span-2', 'md:col-span-3', 'md:col-span-3']
function WorkTile({ item, open, reduce, visible }: { item: (typeof c.projects)[number]; open: (m: Media) => void; reduce: boolean; visible: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const inView = useInView(ref, { amount: .1 })
  const [hover, setHover] = useState(false)
  return <button ref={ref} type="button" onPointerEnter={e => setHover(e.pointerType === 'mouse')} onPointerLeave={() => setHover(false)} onClick={() => open(item.preview ? item : { ...item, video: undefined })} className="group relative isolate block size-full min-h-[216px] overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] text-left focus-visible:outline-offset-[-5px]">
    <Photo item={item} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105" />
    {item.preview && <Video item={item} active={hover && inView && visible && !reduce} loop />}
    <span className="absolute inset-0 bg-[linear-gradient(#08051090,transparent_32%,transparent_46%,#080510ef)]" />
    <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-[#100c19df] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">{item.category}</span>
    <span className="absolute bottom-0 flex w-full items-end justify-between gap-3 p-4 text-white sm:p-5"><span><span className="block font-display text-xl font-bold leading-tight sm:text-2xl">{item.title}</span><span className="mt-1 block text-sm text-[#e5deeb]">{item.note}</span></span><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/35 bg-[#0c0815a0] transition-colors group-hover:bg-white group-hover:text-black">{item.preview ? <Play size={17} fill="currentColor" /> : <ArrowUpRight size={19} />}</span></span>
  </button>
}
function Work({ open, reduce, visible }: { open: (m: Media) => void; reduce: boolean; visible: boolean }) {
  const [filter, setFilter] = useState('All')
  return <section id="work" className={`${wrap} py-16 sm:py-24`}>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
      <div><Tag>{c.work.label}</Tag><h2 className={`${heading} mt-3`}>{c.work.title}</h2></div>
      <p className={`max-w-[290px] text-base leading-relaxed ${sub}`}>{c.work.description}</p>
    </div>
    <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter projects">{c.work.filters.map(label => <button type="button" key={label} aria-pressed={filter === label} className={`${pill} ${filter === label ? 'bg-[var(--signal)] text-[var(--on-signal)]' : outline}`} onClick={() => setFilter(label)}>{label}</button>)}</div>
    <div className={`relative grid gap-3.5 sm:grid-cols-2 md:grid-cols-6 md:gap-4 ${filter === 'All' ? 'md:auto-rows-[230px]' : ''}`}>
      <AnimatePresence initial={false} mode="popLayout">{c.projects.map((item, index) => (filter === 'All' || item.category === filter) && <motion.div key={item.title} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : .27 }} className={filter === 'All' ? tileSizes[index] : 'md:col-span-2'}><WorkTile item={item} open={open} reduce={reduce} visible={visible} /></motion.div>)}</AnimatePresence>
    </div>
  </section>
}

function Counter({ item, reduce }: { item: (typeof c.stats.items)[number]; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: .45 })
  const [number, setNumber] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, item.value, { duration: 1.35, ease: 'easeOut', onUpdate: value => setNumber(Math.round(value)) })
    return () => controls.stop()
  }, [item.value, inView, reduce])
  return <div ref={ref} className="px-1.5 py-4 sm:px-6 sm:py-8"><div className="font-display text-[clamp(2rem,8vw,7.2rem)] font-bold leading-none tracking-[-.085em]" aria-label={`${item.value}${item.suffix}`}><span aria-hidden>{reduce ? item.value : number}<span className="text-[var(--signal)]">{item.suffix}</span></span></div><p className={`${tiny} mt-2 ${sub}`}>{item.label}</p></div>
}
function Process({ reduce }: { reduce: boolean }) {
  const icons = [Focus, Aperture, Clapperboard]
  return <section id="process" className="border-y border-[var(--line)] bg-[var(--glass)]">
    <div className={`${wrap} py-16 sm:py-24`}>
      <Tag>{c.process.label}</Tag><h2 className={`${heading} mt-3`}>{c.process.title}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{c.process.steps.map((step, i) => {
        const Icon = icons[i]
        return <motion.article key={step.title} initial={reduce ? false : { opacity: .5, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: reduce ? 0 : .46, delay: reduce ? 0 : i * .13 }} className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6 [background-image:radial-gradient(ellipse_at_top_right,var(--cursor-glow),transparent_65%)] sm:p-7">
          <div className="flex items-center justify-between text-[var(--signal)]"><Icon size={26} /><span className={tiny}>0{i + 1}</span></div>
          <h3 className="mt-9 font-display text-3xl font-bold tracking-tight">{step.title}</h3><p className={`mt-2 text-base leading-relaxed ${sub}`}>{step.description}</p>
        </motion.article>
      })}</div>
      <div className="mt-14 rounded-[24px] border border-[var(--line)] bg-[var(--bg)] p-4 sm:mt-20 sm:p-7"><Tag>{c.stats.label}</Tag><div className="mt-3 grid grid-cols-3 divide-x divide-[var(--line)]">{c.stats.items.map(item => <Counter key={item.label} item={item} reduce={reduce} />)}</div></div>
    </div>
  </section>
}

function ReelRing({ reduce, visible, open }: { reduce: boolean; visible: boolean; open: (m: Media) => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, { amount: .16 })
  const [reels] = useState(() => {
    const items = [c.hero.feature, ...c.projects].map(item => ({ item, offset: Math.round(Math.random() * 34 - 17) }))
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[items[i], items[j]] = [items[j], items[i]]
    }
    return items
  })
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const [front, setFront] = useState(0)
  const frontRef = useRef(0)
  const rotation = useRef(0)
  const paused = useRef({ hover: false, focus: false })
  const drag = useRef<{ id: number; x: number; angle: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const step = 360 / reels.length
  const paint = useCallback(() => {
    if (ring.current) ring.current.style.transform = `rotateX(-7deg) rotateY(${rotation.current}deg)`
    let closest = 0
    let max = -2
    cards.current.forEach((card, i) => {
      const depth = Math.cos((i * step + rotation.current) * Math.PI / 180)
      if (depth > max) { max = depth; closest = i }
      if (card) {
        card.style.setProperty('--brightness', `${.54 + .46 * Math.max(0, depth)}`)
        card.style.setProperty('--blur', `${Math.max(0, -.5 - depth) * 3}px`)
      }
    })
    if (closest !== frontRef.current) { frontRef.current = closest; setFront(closest) }
  }, [step])
  useEffect(() => {
    if (reduce) return
    paint()
    if (!inView || !visible) return
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      if (last && !paused.current.hover && !paused.current.focus && !drag.current) {
        rotation.current -= Math.min(50, now - last) * .007
        paint()
      }
      last = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, visible, paint, reduce])
  const turn = (direction: number) => {
    if (reduce) setFront(i => (i + direction + reels.length) % reels.length)
    else { rotation.current = Math.round(rotation.current / step) * step - direction * step; paint() }
  }
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current || current.id !== e.pointerId) return
    const dx = e.clientX - current.x
    if (!current.moved && Math.abs(dx) > 7) {
      current.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (current.moved) { rotation.current = current.angle + dx * .42; paint() }
  }
  const end = () => { suppressClick.current = !!drag.current?.moved; drag.current = null }
  return <section id="reels" className="relative isolate overflow-hidden pb-12 pt-16 text-center sm:pb-18 sm:pt-24">
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(ellipse_at_50%_52%,var(--hero-glow),transparent_63%)]" />
    <div className={wrap}><div className="flex justify-center"><Tag>{c.ring.label}</Tag></div><h2 className={`${heading} mt-3`}>{c.ring.title}</h2></div>
    <div ref={stage} className={`relative mx-auto w-full max-w-[900px] ${reduce ? 'my-7 flex h-[300px] justify-center' : 'h-[340px] cursor-grab touch-pan-y select-none [perspective:1400px] [--radius:125px] [--reel-width:88px] active:cursor-grabbing sm:h-[490px] sm:[--radius:202px] sm:[--reel-width:132px] lg:[--radius:245px] lg:[--reel-width:152px]'}`}
      onPointerEnter={e => { if (e.pointerType === 'mouse') paused.current.hover = true }} onPointerLeave={() => { paused.current.hover = false; if (drag.current && !drag.current.moved) end() }}
      onFocus={() => { paused.current.focus = true }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) paused.current.focus = false }}
      onPointerDown={e => { suppressClick.current = false; if (!reduce && e.isPrimary && e.button === 0) drag.current = { id: e.pointerId, x: e.clientX, angle: rotation.current, moved: false } }} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
      {reduce ? <button type="button" onClick={() => open(reels[front].item)} className="relative aspect-[9/16] overflow-hidden rounded-[24px] border border-white/50" aria-label={`Play ${reels[front].item.title}`}><Photo key={reels[front].item.title} item={reels[front].item} className="size-full" /><span className="absolute inset-0 grid place-items-center bg-black/25 text-white"><Play fill="currentColor" /></span></button> :
        <div ref={ring} className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {reels.map(({ item, offset }, i) => <div key={item.title} className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]" style={{ transform: `rotateY(${i * step}deg) translateZ(var(--radius)) translateY(${offset}px)` }}>
            <button ref={el => { cards.current[i] = el }} type="button" tabIndex={i === front ? 0 : -1} onClick={e => { if (!suppressClick.current || e.detail === 0) open(item) }} aria-label={`Play ${item.title}`} className="pointer-events-auto absolute left-0 top-0 aspect-[9/16] w-[var(--reel-width)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[16px] border border-white/45 bg-[#191321] text-white shadow-[0_12px_36px_#0007] [filter:brightness(var(--brightness,1))_blur(var(--blur,0px))] sm:rounded-[21px]">
              <Photo item={item} className="absolute inset-0 size-full" />
              <Video item={item} active={inView && visible && Math.min(Math.abs(front - i), reels.length - Math.abs(front - i)) <= 2} loop />
              <span className="absolute inset-0 flex items-end justify-between gap-1 bg-linear-to-t from-[#09050edc] via-transparent to-transparent p-2.5 text-left [backface-visibility:hidden] sm:p-3"><span className="text-sm font-semibold leading-tight">{item.title}</span><Play size={15} fill="currentColor" className="mb-0.5 shrink-0" /></span>
            </button>
          </div>)}
        </div>}
    </div>
    <div className={`${wrap} -mt-2 flex items-center justify-center gap-2 sm:gap-4`}>
      <button type="button" onClick={() => turn(-1)} aria-label="Previous reel" className={`grid size-11 shrink-0 place-items-center rounded-full ${outline}`}><ArrowLeft size={18} /></button>
      <p className={`text-sm ${sub}`}>{reduce ? 'Choose a reel to watch' : c.ring.instruction}</p>
      <button type="button" onClick={() => turn(1)} aria-label="Next reel" className={`grid size-11 shrink-0 place-items-center rounded-full ${outline}`}><ArrowRight size={18} /></button>
    </div>
  </section>
}

function Lightbox({ item, close }: { item: Media; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const dialog = ref.current
    const origin = document.activeElement
    dialog?.showModal()
    return () => { dialog?.close(); if (origin instanceof HTMLElement) origin.focus() }
  }, [])
  return <dialog ref={ref} aria-labelledby="media-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,780px)] max-w-none overflow-auto rounded-[24px] border border-white/20 bg-[#151021] p-0 text-white shadow-2xl backdrop:bg-[#050409de] backdrop:backdrop-blur-md">
    <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5"><div><h2 id="media-title" className="font-display text-2xl font-bold">{item.title}</h2><p className="text-sm text-[#d6cade]">{item.note}</p></div><button autoFocus type="button" onClick={close} aria-label="Close lightbox" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-black"><X size={21} /></button></div>
    <div className="grid min-h-40 place-items-center bg-[#08060c] p-2 sm:p-3">{item.video && !failed ? <video src={item.video} poster={item.image} autoPlay muted controls playsInline onError={() => setFailed(true)} className="max-h-[72dvh] max-w-full rounded-xl" /> : <Photo item={item} className="max-h-[72dvh] max-w-full rounded-xl object-contain" />}{failed && <p className="p-2 text-sm">Video unavailable. Showing the cover image.</p>}</div>
  </dialog>
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const id = stored('riya-theme', 'midnight')
    return themes.some(t => t.id === id) ? id : 'midnight'
  })
  const [sound, setSound] = useState(() => stored('riya-sound', 'on') === 'on')
  const [intro, setIntro] = useState<'ready' | 'leaving' | 'done'>('ready')
  const [menu, setMenu] = useState(false)
  const [modal, setModal] = useState<Media | null>(null)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const first = useRef<HTMLAnchorElement>(null)
  const audio = useRef<HTMLAudioElement | null>(null)
  const fallback = useRef<AudioContext | null>(null)
  const reduce = !!useReducedMotion()
  const locked = intro !== 'done' || Boolean(modal)
  useEffect(() => {
    if (!locked) return
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = old }
  }, [locked])
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])
  useEffect(() => {
    if (intro !== 'leaving') return
    const timer = window.setTimeout(() => setIntro('done'), reduce ? 0 : 510)
    return () => window.clearTimeout(timer)
  }, [intro, reduce])
  useEffect(() => { if (intro === 'done' && !location.hash) first.current?.focus({ preventScroll: true }) }, [intro])
  const playShutter = () => {
    if (!sound) return
    try {
      const ctx = fallback.current ??= new AudioContext()
      void ctx.resume().catch(() => undefined)
    } catch { /* audio is optional */ }
    const clip = audio.current ??= new Audio(c.shutter)
    clip.currentTime = 0
    void clip.play().catch(() => {
      const ctx = fallback.current
      if (!ctx || !sound) return
      const length = Math.round(ctx.sampleRate * .11)
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) {
        const time = i / ctx.sampleRate
        data[i] = (Math.random() * 2 - 1) * (.30 * Math.exp(-time * 88) + (time > .049 ? .23 * Math.exp(-(time - .049) * 92) : 0))
      }
      const node = ctx.createBufferSource()
      node.buffer = buffer
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 1700
      node.connect(filter).connect(ctx.destination)
      node.start()
    })
  }
  const enter = (withSound: boolean) => {
    if (intro !== 'ready') return
    if (withSound) playShutter()
    setIntro('leaving')
  }
  const open = (item: Media) => { playShutter(); setModal(item) }
  const visible = pageVisible && !modal && intro === 'done'
  return <div data-theme={theme} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
    <div inert={intro !== 'done'}>
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--header)] backdrop-blur-xl">
        <div className={`${wrap} flex min-h-[70px] items-center justify-between gap-2`}>
          <a ref={first} href="#top" aria-label="Riya Studio home" className="flex min-h-11 items-center rounded-md"><Brand /></a>
          <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">{c.nav.map(([label, href]) => <a key={label} href={href} className={`${pill} px-3 ${sub} hover:text-[var(--text)]`}>{label}</a>)}</nav>
          <div className="flex items-center gap-1 sm:gap-3">
            <button type="button" aria-pressed={sound} aria-label={`Sound ${sound ? 'on' : 'off'}`} onClick={() => { if (sound) { audio.current?.pause(); void fallback.current?.suspend().catch(() => undefined) } setSound(!sound); save('riya-sound', sound ? 'off' : 'on') }} className={`${pill} ${outline} px-3`}>{sound ? <AudioLines size={17} /> : <VolumeX size={17} />}<span className="max-[370px]:hidden">Sound {sound ? 'on' : 'off'}</span></button>
            <button type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-full md:hidden">{menu ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menu && <nav id="mobile-nav" aria-label="Mobile navigation" onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus() } }} className={`${wrap} flex flex-wrap gap-1 border-t border-[var(--line)] py-2 md:hidden`}>{c.nav.map(([label, href]) => <a key={label} href={href} className={pill} onClick={() => { setMenu(false); const target = document.querySelector<HTMLElement>(href); target?.setAttribute('tabindex', '-1'); target?.focus({ preventScroll: true }) }}>{label}</a>)}</nav>}
      </header>
      <main>
        <Hero active={intro === 'done'} reduce={reduce} visible={visible} open={open} />
        <Marquee />
        <Work open={open} reduce={reduce} visible={visible} />
        <Process reduce={reduce} />
        <ReelRing reduce={reduce} visible={visible} open={open} />
        <section id="contact" className={`${wrap} pb-12 pt-6 sm:pb-20`}>
          <div className="relative isolate overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-6 py-11 [background-image:radial-gradient(ellipse_at_top_right,var(--hero-glow),transparent_70%),linear-gradient(120deg,var(--cursor-glow),transparent)] sm:px-12 sm:py-15">
            <Aperture aria-hidden className="pointer-events-none absolute -right-10 -top-14 -z-10 size-[min(62%,360px)] rotate-12 text-[var(--signal)] opacity-[.16]" strokeWidth={.65} />
            <Tag>{c.contact.label}</Tag><h2 className={`${heading} mt-4 max-w-[780px]`}>{c.contact.title}</h2><p className={`mt-5 text-base ${sub}`}>{c.contact.description}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">{c.contact.links.map(({ label, url }, i) => <a key={label} href={url} target={i ? '_blank' : undefined} rel={i ? 'noreferrer' : undefined} className={i === 0 ? primary : `${pill} ${outline}`}>{label}<ArrowUpRight size={16} /></a>)}</div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--line)]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-22 pt-5 sm:pb-7`}><a href="#top" className="flex min-h-11 items-center"><Brand /></a><p className={`text-sm ${sub}`}>© {new Date().getFullYear()} {c.name}</p><a href="#top" className={`${pill} ${outline}`}>Back to top <ArrowDown size={16} className="rotate-180" /></a></div>
      </footer>
      <div role="group" aria-label="Color theme" className="fixed bottom-3 right-3 z-30 flex rounded-full border border-[var(--line)] bg-[var(--header)] p-0.5 shadow-xl backdrop-blur-xl sm:bottom-5 sm:right-5">
        {themes.map(t => <button key={t.id} type="button" title={t.label} aria-label={t.label} aria-pressed={theme === t.id} onClick={() => { setTheme(t.id); save('riya-theme', t.id) }} className="grid size-11 place-items-center rounded-full"><span className={`size-3.5 rounded-full border border-black/30 ${theme === t.id ? 'ring-1 ring-[var(--text)] ring-offset-3 ring-offset-[var(--bg)]' : ''}`} style={{ backgroundColor: t.dot } as CSSProperties} /></button>)}
      </div>
    </div>
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] opacity-[.14] [background-image:url('/media/grain.svg')]" />
    <AnimatePresence>{intro !== 'done' && <motion.div key="gate" exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : .28 }} className="fixed inset-0 z-50"><Intro leaving={intro === 'leaving'} enter={enter} reduce={reduce} /></motion.div>}</AnimatePresence>
    {modal && <Lightbox key={modal.title} item={modal} close={() => setModal(null)} />}
  </div>
}
