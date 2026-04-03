"use client"

import { motion } from "motion/react"

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-8 px-6 border-t border-border bg-cream"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#"
          className="font-serif text-xl font-black tracking-tight text-ink"
        >
          <em>Aula</em><span className="text-amber">.</span>
        </a>
        <span className="text-sm text-muted-foreground">
          Hecho con 💛 en Cartagena, Colombia · 2026
        </span>
      </div>
    </motion.footer>
  )
}
