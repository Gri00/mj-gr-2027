import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const WEDDING_DATE = '26. 09. 2027.'
const EASE = [0.22, 1, 0.36, 1] as const

export default function InvitationScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const heroOpacity = useTransform(scrollYProgress, [0.03, 0.2], [1, 0])
  const heroY = useTransform(scrollYProgress, [0.03, 0.2], [0, -40])

  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])

  const envelopeY = useTransform(scrollYProgress, [0, 0.32], [190, 0])
  const envelopeScale = useTransform(scrollYProgress, [0, 0.32, 0.85], [0.92, 1, 1.04])
  const envelopeGroupOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0.4])
  const envelopeGroupY = useTransform(scrollYProgress, [0.85, 1], [0, 30])

  const flapRotateX = useTransform(scrollYProgress, [0.28, 0.58], [0, -165])
  const sealOpacity = useTransform(scrollYProgress, [0.26, 0.37], [1, 0])
  const sealScale = useTransform(scrollYProgress, [0.26, 0.37], [1, 0.5])

  const letterOpacity = useTransform(
    scrollYProgress,
    [0.42, 0.56, 0.93, 1],
    [0, 1, 1, 0],
  )
  const letterY = useTransform(scrollYProgress, [0.42, 0.8], [80, -34])
  const letterScale = useTransform(scrollYProgress, [0.42, 0.82], [0.76, 1])

  return (
    <div ref={containerRef} className="relative h-[360vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(184,147,90,0.10),_transparent_65%)]" />

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 mb-12 text-center sm:mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="mb-4 font-serif text-xs uppercase tracking-[0.5em] text-gold sm:text-sm"
          >
            Venčanje
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
            className="font-display text-[14vw] italic leading-[1.08] text-ink sm:text-6xl md:text-7xl"
          >
            Milica <span className="not-italic text-gold">&amp;</span> Grigorije
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
            className="mt-6 font-serif text-lg tracking-[0.35em] text-ink-soft sm:text-2xl"
          >
            {WEDDING_DATE}
          </motion.p>
        </motion.div>

        <motion.div
          style={{ opacity: envelopeGroupOpacity, y: envelopeGroupY }}
          className="relative z-10"
        >
          <motion.div style={{ y: envelopeY, scale: envelopeScale }} className="relative">
            <motion.div
              style={{ opacity: letterOpacity, y: letterY, scale: letterScale }}
              className="absolute left-1/2 top-0 z-20 w-[min(86vw,380px)] -translate-x-1/2 rounded-sm bg-[#fffbf2] p-7 text-center ring-1 ring-gold-light/50 shadow-[0_25px_60px_-15px_rgba(61,52,39,0.4)] sm:w-[380px] sm:p-9"
            >
              <p className="font-display text-lg italic text-gold sm:text-xl">
                Pozivnica
              </p>
              <div className="mx-auto my-3 h-px w-10 bg-gold-light" />
              <p className="font-serif text-[15px] leading-relaxed text-ink-soft sm:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
              <p className="mt-4 font-display italic text-ink">
                Milica &amp; Grigorije
              </p>
            </motion.div>

            <div
              className="relative h-[210px] w-[300px] rounded-md border border-gold-light/60 bg-gradient-to-b from-envelope to-envelope-shadow shadow-[0_30px_70px_-20px_rgba(61,52,39,0.45)] sm:h-[240px] sm:w-[340px]"
              style={{ perspective: 1400 }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.25), rgba(0,0,0,0.06))',
                }}
              />

              <motion.div
                style={{ rotateX: flapRotateX, transformOrigin: 'top center' }}
                className="absolute inset-x-0 top-0 z-10 h-[58%] [backface-visibility:hidden] [transform-style:preserve-3d]"
              >
                <div
                  className="h-full w-full bg-gradient-to-b from-envelope-flap to-envelope-shadow shadow-[0_6px_18px_rgba(61,52,39,0.25)]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
                <motion.div
                  style={{ opacity: sealOpacity, scale: sealScale }}
                  className="absolute left-1/2 top-[46%] flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-gold text-paper shadow-md sm:h-11 sm:w-11"
                >
                  <span className="font-display text-base italic sm:text-lg">
                    MG
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-ink-soft"
        >
          <span className="font-serif text-xs uppercase tracking-[0.35em]">
            Skrolujte
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-lg"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </div>
  )
}
