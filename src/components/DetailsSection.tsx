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
        <p className="font-display text-2xl italic text-lila sm:text-[1.8rem]">
          Detalji
        </p>
        <div className="mx-auto my-4 h-px w-12 bg-lila-light" />
        <p className="font-serif text-lg leading-relaxed text-ink-soft sm:text-[1.2rem]">
          Svi pozvani gosti mogu da dodju do Hotela Termal u Mataruškoj Banji gde će se održati opštinsko venčanje i proslava.
          Na terasi ispred sale će se održati ceremonija venčanja, a nakon toga će početi proslava u sali Hotela Termal.
        </p>

        <div className="my-8 grid grid-cols-2 gap-6 text-left">
          <div>
            <p className="font-serif text-[0.9rem] uppercase tracking-[0.3em] text-lila">
              Opštinsko venčanje
            </p>
            <p className="mt-2 font-serif text-[1.2rem] text-ink-soft">Hotel Termal terasa, Mataruška Banja, 16:00h</p>
          </div>
          <div>
            <p className="font-serif text-[0.9rem] uppercase tracking-[0.3em] text-lila">
              Proslava
            </p>
            <p className="mt-2 font-serif text-[1.2rem] text-ink-soft">Hotel Termal, Mataruška Banja, 17:00h</p>
          </div>
        </div>

        <p className="font-serif text-lg leading-relaxed text-ink-soft sm:text-[1.2rem]">
          Molimo vas da potvrdite svoj dolazak do 1. juna 2027. godine.
        </p>

        <div className="mx-auto my-6 h-px w-12 bg-gold-light" />
        <p className="font-display italic text-ink text-[1.2rem]">Hvala vam i jedva čekamo da proslavimo sa vama.</p>
      </motion.div>
    </section>
  )
}
