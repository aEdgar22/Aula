"use client"

import { motion, useInView } from "motion/react"
import { useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

export function CtaSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isError, setIsError] = useState(false)

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      setIsError(true)
      setTimeout(() => setIsError(false), 1500)
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      if (!res.ok) throw new Error()
      setIsSubmitted(true)
    } catch {
      setIsError(true)
      setTimeout(() => setIsError(false), 1500)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="register" className="py-28 px-6 bg-cream border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute top-20 left-10 w-64 h-64 bg-teal/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-amber/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal/10 mb-8"
        >
          <Sparkles className="w-8 h-8 text-teal" />
        </motion.div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-ink leading-[1.1] tracking-tight text-balance">
          Sé de los primeros
          <br />
          en usar <em className="text-teal">Aula</em>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-lg text-muted-foreground max-w-lg mx-auto text-pretty"
        >
          Estamos construyendo esto para docentes colombianos. Tu opinión dará forma al producto.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10"
        >
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`h-14 px-6 bg-white border-2 rounded-xl text-ink placeholder:text-muted-foreground/60 focus-visible:ring-teal focus-visible:border-teal transition-all text-base ${isError ? "border-destructive" : "border-border"
                  }`}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="h-14 px-8 bg-teal hover:bg-teal/90 text-white font-semibold rounded-xl transition-all group text-base disabled:opacity-70"
              >
                {isLoading ? (
                  <span>Guardando...</span>
                ) : (
                  <>
                    <span>Reservar mi lugar</span>
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 bg-teal text-white px-10 py-5 rounded-2xl font-semibold text-lg"
            >
              <CheckCircle2 className="h-6 w-6" />
              <span>¡Perfecto! Estás en la lista 🙌</span>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}
