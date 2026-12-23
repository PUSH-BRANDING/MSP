import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import brandmarkLight from '../assets/msp-brandmark-Light.png'
import fullLogoLight from '../assets/msp-full-logo-light.png'

const REVEAL_EASE = [0.22, 1, 0.36, 1]
const EXIT_EASE = [0.76, 0, 0.24, 1]

export default function Preloader({ onDone }) {
  const reduceMotion = useReducedMotion()
  const [stage, setStage] = useState(reduceMotion ? 'full' : 'mark')

  useEffect(() => {
    if (reduceMotion) {
      const done = setTimeout(onDone, 700)
      return () => clearTimeout(done)
    }

    const fullTimer = setTimeout(() => setStage('full'), 1300)
    const doneTimer = setTimeout(onDone, 3500)
    const failsafeTimer = setTimeout(onDone, 5000) // absolute fail-safe: never hang on the preloader
    return () => {
      clearTimeout(fullTimer)
      clearTimeout(doneTimer)
      clearTimeout(failsafeTimer)
    }
  }, [onDone, reduceMotion])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#000000] px-5 text-[#FFFFFF]"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: EXIT_EASE }}
    >
      <div className="relative flex min-h-[200px] w-full max-w-md flex-col items-center justify-center text-center">
        {reduceMotion ? (
          <img
            src={fullLogoLight}
            alt="Modern Specialties for Projects (MSP)"
            className="h-auto w-64 object-contain md:w-80"
          />
        ) : (
          <AnimatePresence mode="wait">
            {stage === 'mark' ? (
              <motion.div
                key="mark"
                className="relative flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.86, clipPath: 'circle(0% at 50% 50%)' }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  clipPath: 'circle(75% at 50% 50%)',
                  transition: { duration: 0.8, ease: REVEAL_EASE },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.92,
                  clipPath: 'circle(0% at 50% 50%)',
                  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#C9A464]/20 blur-2xl md:h-56 md:w-56"
                />
                <img
                  src={brandmarkLight}
                  alt="MSP"
                  className="relative h-32 w-32 object-contain md:h-40 md:w-40"
                />
              </motion.div>
            ) : (
              <motion.div
                key="full"
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: REVEAL_EASE }}
              >
                <img
                  src={fullLogoLight}
                  alt="Modern Specialties for Projects (MSP)"
                  className="h-auto w-64 object-contain sm:w-72 md:w-80"
                />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: REVEAL_EASE }}
                  className="mx-auto mt-6 h-[2px] w-16 origin-center bg-[#C9A464]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  )
}
