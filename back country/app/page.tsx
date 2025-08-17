'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion'
import { FiArrowRight, FiCheck, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa'

/* ----------------------------- Motion helpers ----------------------------- */
const EASE_OUT = [0.16, 1, 0.3, 1] as const

// Generic containers/cards
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } } as const
const card = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
} as const

// Mobile menu
const menuPanel = {
  closed: { height: 0, opacity: 0 },
  open: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.28, ease: EASE_OUT, when: 'beforeChildren', staggerChildren: 0.045 },
  },
} as const
const menuItem = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } },
} as const
const topLine = { closed: { y: 0, rotate: 0 }, open: { y: 6, rotate: 45 } } as const
const midLine = { closed: { opacity: 1 }, open: { opacity: 0 } } as const
const botLine = { closed: { y: 0, rotate: 0 }, open: { y: -6, rotate: -45 } } as const

/* -------------------------------- Sections -------------------------------- */
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Aarav Shrestha',
      role: 'Kathmandu, Nepal',
      quote:
        'Safe guiding, dialed logistics, and proper snowboarding. The 7-day Kashmir trip balanced learning and adventure perfectly.',
      avatar: 'Arav.png',
      date: 'Jan 2024',
    },
    {
      name: 'Yuna Kim',
      role: 'Seoul, Korea',
      quote:
        'Loved the focus on safety and culture. Smooth pacing for our mixed group and genuinely kind guides. Will be back!',
      avatar: 'Monalisa.png',
      date: 'Feb 2025',
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center text-black"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          Client&apos;s Reviews
        </motion.h2>

        <motion.p
          className="mx-auto mt-3 max-w-xl text-center text-gray-600"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
        >
          Two honest takes—from Nepal to Kashmir. Safety first, unforgettable lines next.
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name + i}
              variants={card}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
                <div className="text-orange-600" aria-label="5 star rating">
                  ★★★★★
                </div>
              </div>

              <blockquote className="mt-4 text-gray-800 leading-relaxed">“{t.quote}”</blockquote>

              <figcaption className="mt-5 flex items-center gap-3">
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-gray-200"
                    loading="lazy"
                    draggable={false}
                  />
                ) : (
                  <div className="h-11 w-11 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700 ring-1 ring-gray-200">
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-black">{t.name}</div>
                  <div className="text-xs text-gray-500">
                    {t.role} • {t.date}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
          className="mt-10 flex justify-center"
        >
          <a href="#booking" className="rounded-xl bg-gray-900 px-5 py-2 font-semibold text-white shadow hover:shadow-md">
            Plan your ride
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSent(true)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section id="contact" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center text-black"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          Contact
        </motion.h2>

        <motion.p
          className="mx-auto mt-3 max-w-2xl text-center text-gray-600"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
        >
          Questions about the 3-day or 7-day packages? Want a custom plan? We’d love to help.
        </motion.p>

        <motion.div
          className="mt-10 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {[
            {
              title: 'Email',
              value: 'himalayanmadness@gmail.com',
              href: 'mailto:himalayanmadness@gmail.com',
              sub: 'We reply within 24 hrs',
            },
            {
              title: 'Phone / WhatsApp',
              value: '+977-9846067648',
              href: 'https://wa.me/977984606748',
              sub: '9:00–18:00 NPT',
            },
            {
              title: 'Location',
              value: 'Pokhara & Kathmandu, Nepal',
              href: '#contact',
              sub: 'Operations in Himalaya region',
            },
          ].map((c) => (
            <motion.a
              key={c.title}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 160, damping: 16 }}
              href={c.href}
              className="block rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow"
            >
              <div className="text-sm text-gray-500">{c.title}</div>
              <div className="mt-1 text-lg font-semibold text-black">{c.value}</div>
              <div className="text-xs text-gray-500">{c.sub}</div>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-xl font-bold text-black">Send us a message</h3>
            <p className="mt-1 text-sm text-gray-600">Tell us about your dates, group size, and experience level.</p>

            <form onSubmit={onSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full name</label>
                <input
                  required
                  type="text"
                  className="mt-1 block w-full text-black rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
                  placeholder="Your name"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    required
                    type="email"
                    className="mt-1 block w-full text-black rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone (optional)</label>
                  <input
                    type="tel"
                    className="mt-1 block w-full text-black  rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
                    placeholder="+977…"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm  font-medium text-gray-700">Interested in</label>
                <select
                  className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white text-gray-400"
                  defaultValue="7-day"
                >
                  <option value="3-day">3-day Snowboard (Kashmir)</option>
                  <option value="7-day">7-day Snowboard (Kashmir)</option>
                  <option value="custom">Custom itinerary</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  required
                  rows={4}
                  className="mt-1 text-black block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
                  placeholder="Dates, group size, ability level, special requests…"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center rounded-xl bg-gray-900 px-5 py-2 font-semibold text-white shadow hover:shadow-md disabled:opacity-60"
              >
                {loading ? 'Sending…' : 'Send message'}
              </button>

              {sent && <p className="text-sm text-emerald-600">Thanks! Your message has been sent. We’ll get back to you soon.</p>}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
            className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
          >
            <div className="overflow-hidden rounded-xl">
              <iframe
                title="Backcountry Nepal area"
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.219051632697!2d85.323959!3d27.707942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a1f4c8a7d%3A0x90f7d0c0d2f0e59a!2sKathmandu!5e0!3m2!1sen!2snp!4v1700000000000"
              />
            </div>
            <div className="mt-3 text-sm text-gray-600">Kathmandu &amp; Pokhara base • Trips run across Nepal &amp; Kashmir.</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function VisionSection() {
  return (
    <section id="vision" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl text-black font-bold text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          Our Vision
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-2xl text-center text-gray-600"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
        >
          Purposeful adventures, sustainable practices, and unforgettable human experiences in the Himalayas.
        </motion.p>

        <motion.div
          className="mt-14 grid gap-8 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 140, damping: 15 }}
            className="group relative"
          >
            <div className="rounded-2xl p-[1.5px] bg-gray-300 shadow-amber-100">
              <div className="rounded-2xl bg-white backdrop-blur-md shadow-xl p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl text-black font-bold">Goals</h3>
                </div>
                <ul className="mt-5 space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-[11px]">✓</span>
                    <span>Provide transformational mountain adventures that inspire respect for nature while pushing personal boundaries—safely.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-[11px]">✓</span>
                    <span>Deliver high-quality trekking and adventure services to travelers with consistent excellence.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-[11px]">✓</span>
                    <span>Encourage eco-friendly travel practices and stewardship among our guests.</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 140, damping: 15, delay: 0.03 }}
            className="group relative"
          >
            <div className="rounded-2xl p-[1.5px] bg-gray-300 shadow-amber-100">
              <div className="rounded-2xl bg-white backdrop-blur-md shadow-xl p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl text-black font-bold">Purpose</h3>
                </div>
                <ul className="mt-5 space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white text-[11px]">✓</span>
                    <span>Connect adventurers with the purest mountain experiences while promoting sustainable tourism and supporting local communities.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white text-[11px]">✓</span>
                    <span>Act as a bridge between travelers and locals, ensuring mutual benefit and cultural exchange.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mt-1 mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white text-[11px]">✓</span>
                    <span>Educate guests about responsible travel and the importance of protecting fragile environments.</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <a
            href="#itinerary"
            className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-white font-semibold
                       bg-blue-400 hover:shadow-xl transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore the Itinerary
          </a>
        </motion.div>
      </div>
    </section>
  )
}

const MarqueeRow = ({
  images,
  direction,
  duration,
}: {
  images: string[]
  direction: 'ltr' | 'rtl'
  duration: number
}) => {
  const controls = useAnimationControls()
  const GAP = '1rem'

  const start = () => {
    controls.start({
      x: direction === 'ltr' ? ['-100%', '0%'] : ['0%', '-100%'],
      transition: { duration, ease: 'linear', repeat: Infinity },
    })
  }

  useEffect(() => {
    start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction, duration])

  const CARD_W = 'clamp(180px, 28vw, 320px)'
  const CARD_H = 'clamp(130px, 18vw, 224px)'

  return (
    <div className="relative w-full overflow-hidden select-none">
      <motion.div
        animate={controls}
        className="flex flex-nowrap"
        style={{ gap: GAP, willChange: 'transform' }}
        onMouseEnter={() => controls.stop()}
        onMouseLeave={start}
        onTouchStart={() => controls.stop()}
        onTouchEnd={start}
      >
        <div className="flex flex-nowrap shrink-0 basis-full" style={{ gap: GAP }}>
          {images.map((src, i) => (
            <figure
              key={`a-${i}`}
              className="relative overflow-hidden rounded-xl shadow-lg bg-gray-100 flex-none"
              style={{ width: CARD_W, height: CARD_H }}
            >
              <img src={src} alt={`Gallery ${i + 1}`} className="block w-full h-full object-cover" loading="lazy" draggable={false} />
            </figure>
          ))}
        </div>
        <div className="flex flex-nowrap shrink-0 basis-full" style={{ gap: GAP }}>
          {images.map((src, i) => (
            <figure
              key={`b-${i}`}
              className="relative overflow-hidden rounded-xl shadow-lg bg-gray-100 flex-none"
              style={{ width: CARD_W, height: CARD_H }}
            >
              <img src={src} alt={`Gallery loop ${i + 1}`} className="block w-full h-full object-cover" loading="lazy" draggable={false} />
            </figure>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export function ItineraryOverviewSection() {
  const DAY_ROTATE_MS = 5000
  const SLIDE_ROTATE_MS = 3500

  const [activeDay, setActiveDay] = useState<number>(0)
  const [slideIdx, setSlideIdx] = useState<number>(0)
  const [paused, setPaused] = useState<boolean>(false)
  const touchX = useRef<number | null>(null)

  const days: Array<{ title: string; bullets: string[] }> = [
    { title: 'Day 1 • Arrival & Safety', bullets: ['Arrive in Pokhara', '4x4 transfer to lodge', 'Beacon/probe/shovel drill', 'Evening route preview'] },
    { title: 'Day 2 • Opening Lines', bullets: ['Warm-up laps in mellow bowls', 'Guide calibrates group pace', 'Powder stance & balance tips'] },
    { title: 'Day 3 • Trees & Features', bullets: ['Spaced trees & rollers', 'Safe regroup islands', 'Optional natural features (guide-vetted)'] },
    { title: 'Day 4 • Weather Flex', bullets: ['If grounded: resort laps or split tour', 'Snowcraft mini-class', 'Evening media backup'] },
    { title: 'Day 5 • Big Vert Push', bullets: ['Aim for max vertical (conditions first)', 'Staged photo stops', 'Group debrief'] },
    { title: 'Day 6 • Signature Lines', bullets: ['Pick objectives: steeps/trees/features', 'Small sub-groups + efficient shuttles', 'Sunset lap (wx permitting)'] },
    { title: 'Day 7 • Victory Lap & Departure', bullets: ['Sunrise groomer/slackcountry', 'Pack & transfers', 'Share media + farewell'] },
  ]

  const imagesByDay: string[][] = [
    ['/mountain-1.png', '/img1.png', '/route.png'],
    ['/img3.png', '/img2.png', '/route-1.png'],
    ['/walking-1.png', '/walking-2.png', '/walking-3.png'],
    ['/group-photo.png', '/guide.png', '/sunset-mountain.png'],
    ['/img1.png', '/img4.png', '/mountain-1.png'],
    ['/route-1.png', '/walking-4.png', '/group-photo.png'],
    ['/sunset-mountain.png', '/mountain-1.png', '/img1.png'],
  ]

  useEffect(() => {
    setSlideIdx(0)
  }, [activeDay])

  useEffect(() => {
    if (paused) return
    const imgs = imagesByDay[activeDay]
    const id = setInterval(() => setSlideIdx((i) => (i + 1) % imgs.length), SLIDE_ROTATE_MS)
    return () => clearInterval(id)
  }, [activeDay, paused]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActiveDay((d) => (d + 1) % days.length), DAY_ROTATE_MS)
    return () => clearInterval(id)
  }, [paused, days.length])

  const prevSlide = () => {
    const len = imagesByDay[activeDay].length
    setSlideIdx((i) => (i - 1 + len) % len)
  }
  const nextSlide = () => {
    const len = imagesByDay[activeDay].length
    setSlideIdx((i) => (i + 1) % len)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX
    setPaused(true)
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null) return setPaused(false)
    const dx = e.changedTouches[0].clientX - touchX.current
    const THRESH = 40
    if (dx > THRESH) prevSlide()
    else if (dx < -THRESH) nextSlide()
    setPaused(false)
    touchX.current = null
  }

  const pauseOn = () => setPaused(true)
  const pauseOff = () => setPaused(false)

  const [currentImg, setCurrentImg] = useState(imagesByDay[activeDay][slideIdx])
  useEffect(() => {
    setCurrentImg(imagesByDay[activeDay][slideIdx])
  }, [activeDay, slideIdx])

  return (
    <section id="itinerary" className="py-20 bg-white" data-aos="fade-up">
      <div className="max-w-7xl mx-auto px-6 text-black">
        <motion.h2
          className="text-4xl font-bold mb-10 text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          Itinerary Overview
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="self-start" onMouseEnter={pauseOn} onMouseLeave={pauseOff}>
            <ul className="space-y-3 max-h-[65vh] overflow-y-auto pr-2 scroll-smooth">
              {days.map((d, i) => (
                <li key={i}>
                  <button
                    onClick={() => setActiveDay(i)}
                    className={`w-full text-left rounded-xl border px-4 py-3 transition shadow-sm hover:shadow ${
                      activeDay === i
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                    }`}
                    aria-pressed={activeDay === i}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-semibold ${
                          activeDay === i ? 'bg-white text-slate-900' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-base md:text-lg">{d.title}</p>
                        <p className={`text-xs md:text-sm ${activeDay === i ? 'text-slate-200' : 'text-slate-500'}`}>
                          {d.bullets.slice(0, 2).join(' • ')}
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="relative w-full h-[65vh] overflow-hidden rounded-2xl border border-slate-200 shadow"
            data-aos="zoom-in"
            onMouseEnter={pauseOn}
            onMouseLeave={pauseOff}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.img
                key={`${activeDay}-${slideIdx}`}
                src={currentImg}
                alt={`Day ${activeDay + 1} slide`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 1.02 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                loading="lazy"
                draggable={false}
              />
            </AnimatePresence>

            <div className="absolute left-3 top-3 rounded-lg bg-black/60 px-3 py-1 text-white text-xs font-semibold">
              Day {activeDay + 1} / {days.length}
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-9 w-9 rounded-full bg-black/45 text-white hover:bg-black/60 shadow focus:outline-none"
              aria-label="Previous photo"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-9 w-9 rounded-full bg-black/45 text-white hover:bg-black/60 shadow focus:outline-none"
              aria-label="Next photo"
            >
              <FiChevronRight />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {imagesByDay[activeDay].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlideIdx(i)}
                  className={`h-2.5 w-2.5 rounded-full border transition ${
                    slideIdx === i ? 'bg-white border-white' : 'bg-white/40 border-white/60 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2"
          aria-live="polite"
        >
          <h3 className="text-lg md:text-xl font-bold mb-2">{days[activeDay].title}</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
            {days[activeDay].bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

function PricingSection() {
  const [yearly, setYearly] = useState(false)
  const plans = [
    {
      name: 'Travel',
      priceM: 15000,
      priceY: 1055000,
      blurb: '7 days Package- Full Experience',
      features: [
        { text: '6 nights accomodation', ok: true },
        { text: 'All meals included(breakfast, lunch,dinner)', ok: true },
        { text: 'Guided backcountry snowboarding sessions', ok: true },
        { text: 'Advanced & freestyle traning options', ok: true },
        { text: 'Cultural tour in Srinagar & local market visit', ok: true },
      ],
      cta: 'Book Now',
      color: 'from-gray-600 to-gray-800',
      borderGrad: 'from-gray-300/60 via-gray-200/60 to-gray-300/60',
    },
    {
      name: 'Guide',
      priceM: 5000,
      priceY: 35000,
      blurb: 'Guider',
      features: [
        { text: 'Small group (pro guide)', ok: true },
        { text: 'Chooses safety briefings before each run', ok: true },
        { text: 'Carries first-aid and rescue equipment', ok: true },
        { text: 'Airport pickup & drop', ok: true },
        { text: 'Priority support', ok: true },
      ],
      cta: 'Book Now',
      color: 'from-gray-600 to-gray-800',
      borderGrad: 'from-gray-300/60 via-gray-200/60 to-gray-300/60',
      popular: true,
    },
    {
      name: 'Helicopter Adventure',
      priceM: 10000,
      priceY: 70000,
      blurb: 'Private & bespoke experience',
      features: [
        { text: 'Private guide & porter', ok: true },
        { text: 'two to four people seat', ok: true },
        { text: 'Arial view from top', ok: true },
        { text: 'Helicopter add-on options', ok: true },
      ],
      cta: 'Book Now',
      color: 'from-gray-600 to-gray-800',
      borderGrad: 'from-gray-300/60 via-gray-200/60 to-gray-300/60',
    },
  ]

  const numFmt = new Intl.NumberFormat('en-NP')

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center text-black"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.1, ease: EASE_OUT }}
        >
          Pricing
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1 }}
          className="mt-6 flex items-center justify-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className={`text-sm ${!yearly ? 'font-semibold text-black' : 'text-gray-500'}`}>Per person</span>
            <button onClick={() => setYearly((v) => !v)} className="relative h-8 w-14 rounded-full bg-gray-200 transition" aria-label="Toggle billing period">
              <span className={`absolute top-1 left-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${yearly ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm ${yearly ? 'font-semibold text-black' : 'text-gray-500'}`}>Package</span>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              <div className={`rounded-2xl p-[1.5px] bg-gradient-to-br ${p.borderGrad}`}>
                <div className="rounded-2xl bg-white shadow-xl p-6 flex flex-col h-full">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-2xl font-bold text-black">{p.name}</h3>
                    <div className="text-right">
                      <div className="text-3xl font-extrabold text-black">NPR {numFmt.format(yearly ? p.priceY : p.priceM)}</div>
                      <div className="text-xs text-gray-500">{yearly ? '/package' : '/person'}</div>
                    </div>
                  </div>

                  <p className="mt-2 text-gray-600">{p.blurb}</p>

                  <ul className="mt-5 space-y-3 text-sm text-gray-700 flex-1">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start">
                        {f.ok ? <FiCheck className="mt-0.5 mr-2 text-emerald-600" /> : <FiX className="mt-0.5 mr-2 text-gray-400" />}
                        <span className={f.ok ? '' : 'text-gray-400 line-through'}>{f.text}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-white font-semibold
                      bg-gradient-to-r ${p.color} shadow-lg hover:shadow-xl transition-transform
                      group-hover:-translate-y-0.5 active:translate-y-0`}
                  >
                    {p.cta}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingSection() {
  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold text-center text-black"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          Booking Now!!
        </motion.h2>

        <form className="mt-10 bg-white rounded-xl shadow-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" className="mt-1 block w-full  border-black shadow-sm" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="mt-1 block w-full  border-gray-300 shadow-sm" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Package</label>
            <select className="mt-1 block w-full  border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500">
              <option className="text-gray-700">Basic</option>
              <option className="text-gray-700">Standard</option>
              <option className="text-gray-700">Premium</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea rows={4} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm " placeholder="Tell us about your travel dates, group size, or special requests..." />
          </div>

          <button type="submit" className="w-full bg-blue-400 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-transform hover:-translate-y-0.5">
            Submit Booking Request
          </button>
        </form>
      </div>
    </section>
  )
}

function GalleryReveal() {
  const images = [
    '/mountain-1.png',
    '/sunset-mountain.png',
    '/SKI.jpg',
    '/SKII1.jpg',
    '/skateboard.png',
    '/snowboarding.png',
    '/route.png',
    '/route-1.png',
    '/walking-1.png',
    '/walking-2.png',
    '/walking-3.png',
    '/walking-4.png',
    '/group-photo.png',
    '/guide.png',
  ]
  const mid = Math.ceil(images.length / 2)
  const rowTop = images.slice(0, mid)
  const rowBottom = images.slice(mid)

  return (
    <div className="w-full space-y-6 md:space-y-8">
      <MarqueeRow images={rowTop} direction="ltr" duration={28} />
      <MarqueeRow images={rowBottom} direction="rtl" duration={32} />
    </div>
  )
}

/* ---------------------------------- Page ---------------------------------- */
export default function Home() {
  const [isNavVisible, setIsNavVisible] = useState(true)
  const [lastY, setLastY] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY
          if (y > lastY && y > 80) setIsNavVisible(false)
          else setIsNavVisible(true)
          setLastY(y)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  useEffect(() => {
    if (mobileOpen) document.body.classList.add('overflow-hidden')
    else document.body.classList.remove('overflow-hidden')
  }, [mobileOpen])

  const [showPricing, setShowPricing] = useState(false)
  const [showBooking, setShowBooking] = useState(false)
  const pricingRef = useRef<HTMLDivElement | null>(null)
  const bookingRef = useRef<HTMLDivElement | null>(null)

  const openAndScroll = (section: 'pricing' | 'booking') => {
    if (section === 'pricing') {
      if (!showPricing) setShowPricing(true)
      setTimeout(() => pricingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    } else {
      if (!showBooking) setShowBooking(true)
      setTimeout(() => bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.location.hash === '#pricing') openAndScroll('pricing')
    if (window.location.hash === '#booking') openAndScroll('booking')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      {/* Navbar (smart hide + animated mobile menu) */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${isNavVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="relative h-16">
          <div className="absolute inset-0 bg-white/70 backdrop-blur-md border-b border-black/5" />
          <div className="relative h-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
              <div className="flex justify-between h-full items-center">
                <a href="#" className="flex items-center gap-3">
                  <img src="/LOOGOO.jpg" alt="Backcountry Nepal Logo" className="h-10 w-10 rounded-full object-cover" />
                  <span className="sr-only">Backcountry Nepal</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                  <a href="#about" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    About
                  </a>
                  <a href="#itinerary" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    Itinerary
                  </a>
                  <a href="#vision" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    Vision
                  </a>
                  <a href="#testimonials" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    Testimonials
                  </a>

                  <a
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault()
                      openAndScroll('pricing')
                    }}
                    className="text-gray-900 hover:text-emerald-700 hover:underline"
                  >
                    Pricing
                  </a>
                  <a
                    href="#booking"
                    onClick={(e) => {
                      e.preventDefault()
                      openAndScroll('booking')
                    }}
                    className="text-gray-900 hover:text-emerald-700 hover:underline"
                  >
                    Booking
                  </a>

                  <a href="#gallery" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    Gallery
                  </a>
                  <a href="#contact" className="text-gray-900 hover:text-emerald-700 hover:underline">
                    Contact
                  </a>
                </div>

                {/* Mobile Toggle (animated) */}
                <motion.button
                  onClick={() => setMobileOpen((v) => !v)}
                  className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  aria-label="Toggle menu"
                  aria-expanded={mobileOpen}
                  whileTap={{ scale: 0.96 }}
                >
                  <div className="relative h-6 w-6">
                    <motion.span
                      variants={topLine}
                      animate={mobileOpen ? 'open' : 'closed'}
                      className="absolute left-0 top-1 block h-0.5 w-6 bg-current rounded"
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    />
                    <motion.span
                      variants={midLine}
                      animate={mobileOpen ? 'open' : 'closed'}
                      className="absolute left-0 top-1/2 -translate-y-1/2 block h-0.5 w-6 bg-current rounded"
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                    />
                    <motion.span
                      variants={botLine}
                      animate={mobileOpen ? 'open' : 'closed'}
                      className="absolute left-0 bottom-1 block h-0.5 w-6 bg-current rounded"
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    />
                  </div>
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu + Backdrop */}
            <AnimatePresence initial={false}>
              {mobileOpen && (
                <>
                  <motion.div
                    key="backdrop"
                    className="fixed inset-0 z-40 bg-black/20 md:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setMobileOpen(false)}
                  />
                  <motion.div
                    key="mobilemenu"
                    className="md:hidden z-50 border-t border-black/5 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/70"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={menuPanel}
                  >
                    <div className="px-4 py-3 space-y-1">
                      {[
                        { href: '#about', label: 'About' },
                        { href: '#itinerary', label: 'Itinerary' },
                        { href: '#vision', label: 'Vision' },
                        { href: '#testimonials', label: 'Testimonials' },
                        { href: '#pricing', label: 'Price' },
                        { href: '#booking', label: 'Booking' },
                        { href: '#gallery', label: 'Gallery' },
                        { href: '#contact', label: 'Contact' },
                      ].map((item) => (
                        <motion.a
                          key={item.href}
                          variants={menuItem}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-gray-900 hover:bg-gray-100"
                        >
                          {item.label}
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Spacer below fixed nav */}
      <div className="h-16" />

      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/videos/video6.webm" type="video/webm" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center px-6 text-center">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="text-blue-600"> Backcountry</span> <span className="text-blue-200">Nepal</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="text-xl md:text-2xl text-white max-w-3xl mx-auto mb-10">
            Dream it or Live it
          </motion.p>
        </div>
      </section>

      {/* Experiences (cards) */}
      <section id="highlights" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            className="text-4xl text-black font-bold mb-4 text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            Experiences
          </motion.h2>
          <motion.p
            className="mx-auto max-w-2xl text-center text-gray-600"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
          >
            Pick your style—travel logistics handled, pro guiding on line, or a bucket-list heli boost.
          </motion.p>

          <motion.div
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {[
              {
                title: 'Travel',
                img: '/travel.png',
                bullets: ['Domestic flights', 'Airport pickup & drop', 'Luggage handling'],
                tone: 'from-blue-500/20 to-blue-500/0',
                accent: 'text-blue-600',
              },
              {
                title: 'Guide',
                img: '/guidee.png',
                bullets: ['Avalanche briefing', 'Technique coaching', 'Route planning'],
                tone: 'from-emerald-500/20 to-emerald-500/0',
                accent: 'text-emerald-600',
                popular: true,
              },
              {
                title: 'Helicopter Adventure',
                img: '/helicopterride.png',
                bullets: ['Seats for 4', 'Pilot + safety officer', 'Rescue coverage'],
                tone: 'from-amber-500/20 to-amber-500/0',
                accent: 'text-amber-600',
              },
            ].map((c) => (
              <motion.article
                key={c.title}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.98 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className={`pointer-events-none absolute -inset-20 bg-gradient-to-br ${c.tone} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={c.img} alt={c.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" draggable={false} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="relative p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={`text-xl font-bold text-black ${c.accent.replace('text-', 'hover:text-')} transition-colors`}>{c.title}</h3>
                    <a
                      href="#booking"
                      onClick={(e) => {
                        e.preventDefault()
                        document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white shadow hover:shadow-md"
                    >
                      Book <FiArrowRight className="inline-block" />
                    </a>
                  </div>

                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start">
                        <span className={`mt-0.5 mr-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-white border ${c.accent.replace('text-', 'border-').replace('600', '600')} ${c.accent}`}>✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision */}
      <VisionSection />

      {/* Itinerary */}
      <ItineraryOverviewSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Pricing (revealed on demand) */}
      <div id="pricing" ref={pricingRef}>
        <AnimatePresence initial={false}>
          {showPricing && (
            <motion.div
              key="pricing"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <PricingSection />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Booking (revealed on demand) */}
      <div id="booking" ref={bookingRef}>
        <AnimatePresence initial={false}>
          {showBooking && (
            <motion.div
              key="booking"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <BookingSection />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            className="text-4xl text-black font-bold mb-16 text-center"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            Gallery
          </motion.h2>
          <GalleryReveal />
        </div>
      </section>

      {/* Contact */}
      <ContactSection />

      {/* Footer with social + email */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="mb-4">© 2023 Backcountry Nepal. All rights reserved.</p>

          <div className="flex justify-center space-x-4 mb-6">
            <a href="#about" className="hover:underline">
              About
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
            <a href="#terms" className="hover:underline">
              Terms of Service
            </a>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="https://www.facebook.com/backcountrynepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <FaFacebook className="text-2xl" />
            </a>
            <a
              href="https://www.instagram.com/backcountry.np"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <FaInstagram className="text-2xl" />
            </a>
            <a
              href="mailto:himalayanmadness@gmail.com"
              aria-label="Email"
              title="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <FaEnvelope className="text-2xl" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
