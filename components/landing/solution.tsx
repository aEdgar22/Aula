"use client"

import { motion, useInView } from "motion/react"
import { useRef } from "react"

const features = [
  {
    number: "01",
    title: "Centro de documentos inteligente",
    description: "Sube, organiza y encuentra cualquier archivo en segundos. La IA lo clasifica sola."
  },
  {
    number: "02",
    title: "Calificaciones y seguimiento",
    description: "Sin Excel. Registra notas, asistencia y progreso de cada estudiante visualmente."
  },
  {
    number: "03",
    title: "IA que genera por ti",
    description: "Rúbricas, planeaciones de clase, reportes para coordinadores — generados en segundos."
  },
  {
    number: "04",
    title: "Un espacio de trabajo unificado",
    description: "Notas, tareas, comunicados y recursos del curso, todo conectado y siempre disponible."
  }
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ 
        backgroundColor: "rgba(255,255,255,0.12)",
        transition: { duration: 0.2 }
      }}
      className="bg-white/5 border border-white/10 rounded-2xl p-7 transition-all cursor-default"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.5, delay: index * 0.12 + 0.2 }}
        className="font-serif text-4xl font-bold text-amber mb-5"
      >
        {feature.number}
      </motion.div>

      <h3 className="font-semibold text-white text-lg mb-3">{feature.title}</h3>
      <p className="text-[#8fa3b8] text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  )
}

export function Solution() {
  const titleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-6 bg-ink">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-amber mb-3 block">
            La solución
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-paper leading-tight tracking-tight text-balance">
            Todo lo que necesitas
            <br />
            en <em className="not-italic text-amber2">un solo lugar.</em>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
