"use client"

import { motion, useInView } from "motion/react"
import { useRef } from "react"

const steps = [
  {
    number: 1,
    title: "Crea tu espacio",
    description: "Registra tus cursos y materias en minutos. Sin configuración complicada."
  },
  {
    number: 2,
    title: "Sube lo que ya tienes",
    description: "Importa tus documentos de Drive o tu PC. La IA los organiza automáticamente."
  },
  {
    number: 3,
    title: "Deja que la IA trabaje",
    description: "Genera reportes, rúbricas y planeaciones. Tú revisas y apruebas."
  },
  {
    number: 4,
    title: "Enfócate en enseñar",
    description: "Menos tiempo en administración, más tiempo en lo que importa: tus estudiantes."
  }
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="bg-white border border-border rounded-2xl p-8 text-center relative"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: index * 0.15 + 0.2
        }}
        className="w-14 h-14 rounded-full bg-teal text-white flex items-center justify-center mx-auto mb-5"
      >
        <span className="font-serif text-xl font-bold">{step.number}</span>
      </motion.div>

      <h3 className="font-semibold text-ink text-lg mb-2">{step.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>

      {/* Connector line */}
      {index < steps.length - 1 && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.4 }}
          className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border origin-left"
        />
      )}
    </motion.div>
  )
}

export function HowItWorks() {
  const titleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-6 bg-paper">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-amber mb-3 block">
            ¿Cómo funciona?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight">
            Simple desde el primer día.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
