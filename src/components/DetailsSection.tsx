import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

export default function DetailsSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="w-full max-w-md rounded-sm bg-[#fffbf2] p-8 text-center ring-1 ring-gold-light/50 shadow-[0_25px_60px_-15px_rgba(61,52,39,0.35)] sm:p-12"
      >
        <p className="font-display text-xl italic text-gold sm:text-2xl">
          Detalji
        </p>
        <div className="mx-auto my-4 h-px w-12 bg-gold-light" />
        <p className="font-serif text-[15px] leading-relaxed text-ink-soft sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>

        <div className="my-8 grid grid-cols-2 gap-6 text-left">
          <div>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold">
              Ceremonija
            </p>
            <p className="mt-2 font-serif text-ink-soft">Lorem ipsum, 16:00h</p>
          </div>
          <div>
            <p className="font-serif text-xs uppercase tracking-[0.3em] text-gold">
              Proslava
            </p>
            <p className="mt-2 font-serif text-ink-soft">Lorem ipsum, 19:00h</p>
          </div>
        </div>

        <p className="font-serif text-[15px] leading-relaxed text-ink-soft sm:text-base">
          Lorem ipsum dolor sit amet consectetur adipiscing elit, ut labore et
          dolore magna aliqua veniam quis.
        </p>

        <div className="mx-auto my-6 h-px w-12 bg-gold-light" />
        <p className="font-display italic text-ink">Volimo vas i jedva čekamo da proslavimo sa vama.</p>
      </motion.div>
    </section>
  )
}
