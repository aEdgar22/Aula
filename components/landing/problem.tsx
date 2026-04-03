"use client"

import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { Folder, TableProperties, Clock, RefreshCw } from "lucide-react"

const problems = [
  {
    icon: Folder,
    title: "Documentos en todas partes",
    description: "Drive, PC, USB, WhatsApp. Cuando necesitas algo, nunca sabes dónde está."
  },
  {
    icon: TableProperties,
    title: "Excel para todo",
    description: "Calificaciones, asistencia, planeaciones — todo en hojas de cálculo que nadie más entiende."
  },
  {
    icon: Clock,
    title: "Horas en tareas administrativas",
    description: "Reportes, rúbricas, comunicados. Tiempo que debería ir a enseñar, no a copiar y pegar."
  },
  {
    icon: RefreshCw,
    title: "Herramientas que no se hablan",
    description: "Notion por aquí, Drive por allá, WhatsApp con padres, email con coordinadores. Todo fragmentado."
  }
]

function ProblemCard({ problem, index }: { problem: typeof problems[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const Icon = problem.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(0,0,0,0.07)" }}
      className="relative bg-white border border-border rounded-2xl p-7 overflow-hidden group transition-shadow"
    >
      {/* Accent bar */}
      <motion.div
        initial={{ height: 0 }}
        animate={isInView ? { height: "100%" } : { height: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        className="absolute top-0 left-0 w-1 bg-amber"
      />

      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
        className="w-12 h-12 rounded-xl bg-paper flex items-center justify-center mb-5 group-hover:bg-amber/10 transition-colors"
      >
        <Icon className="w-6 h-6 text-ink" />
      </motion.div>

      <h3 className="font-semibold text-ink text-lg mb-2">{problem.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{problem.description}</p>
    </motion.div>
  )
}

export function Problem() {
  const titleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-amber mb-3 block">
            El problema
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight text-balance">
            Ser docente ya es difícil.
            <br />
            El desorden no debería sumarse.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((problem, index) => (
            <ProblemCard key={index} problem={problem} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
