"use client"

import { motion, useInView, useMotionValue, useSpring, useMotionValueEvent } from "motion/react"
import { useRef, useState, useEffect, useMemo, useLayoutEffect, type RefObject } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const CIRCUIT_GRID = 48

const snapToGrid = (value: number, gridSize: number) =>
  Math.round(value / gridSize) * gridSize

const buildManhattanPath = (
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  horizontalFirst: boolean
) => {
  if (horizontalFirst) {
    return `M ${startX} ${startY} L ${endX} ${startY} L ${endX} ${endY}`
  }
  return `M ${startX} ${startY} L ${startX} ${endY} L ${endX} ${endY}`
}

const getCircuitOrigins = (width: number, height: number, gridSize: number) => {
  const snap = (v: number) => snapToGrid(v, gridSize)
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
  const midX = clamp(snap(width / 2), 0, width)
  const midY = clamp(snap(height / 2), 0, height)
  return [
    { x: 0, y: midY },
    { x: width, y: midY },
    { x: midX, y: 0 },
    { x: midX, y: height },
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: 0, y: height },
    { x: width, y: height },
  ]
}

type CircuitLinesProps = {
  heroSectionRef: RefObject<HTMLElement | null>
  circuitPlaneRef: RefObject<HTMLDivElement | null>
}

function CircuitLines({ heroSectionRef, circuitPlaneRef }: CircuitLinesProps) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const springX = useSpring(targetX, { stiffness: 220, damping: 32 })
  const springY = useSpring(targetY, { stiffness: 220, damping: 32 })

  const syncCursorFromSprings = () => {
    setCursor({ x: springX.get(), y: springY.get() })
  }

  useMotionValueEvent(springX, "change", syncCursorFromSprings)
  useMotionValueEvent(springY, "change", syncCursorFromSprings)

  useLayoutEffect(() => {
    const el = circuitPlaneRef.current
    if (!el) return

    const updateSize = () => {
      const { width, height } = el.getBoundingClientRect()
      setSize({ width, height })
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [circuitPlaneRef])

  useEffect(() => {
    if (size.width < 1 || size.height < 1) return

    const cx = size.width / 2
    const cy = size.height / 2
    targetX.set(cx)
    targetY.set(cy)
    setCursor({ x: cx, y: cy })
  }, [size.width, size.height, targetX, targetY])

  useEffect(() => {
    const section = heroSectionRef.current
    const plane = circuitPlaneRef.current
    if (!section || !plane) return

    const handlePointerMove = (event: PointerEvent) => {
      const rect = plane.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      targetX.set(x)
      targetY.set(y)
    }

    const handlePointerLeave = () => {
      const rect = plane.getBoundingClientRect()
      targetX.set(rect.width / 2)
      targetY.set(rect.height / 2)
    }

    section.addEventListener("pointermove", handlePointerMove, { passive: true })
    section.addEventListener("pointerleave", handlePointerLeave)

    return () => {
      section.removeEventListener("pointermove", handlePointerMove)
      section.removeEventListener("pointerleave", handlePointerLeave)
    }
  }, [heroSectionRef, circuitPlaneRef, targetX, targetY])

  const circuits = useMemo(() => {
    const { width, height } = size
    if (width < 1 || height < 1) return []

    const endX = snapToGrid(
      Math.max(0, Math.min(width, cursor.x)),
      CIRCUIT_GRID
    )
    const endY = snapToGrid(
      Math.max(0, Math.min(height, cursor.y)),
      CIRCUIT_GRID
    )

    const colors = ["#1a7f74", "#e8a020", "#1a7f74", "#e8a020"]
    const origins = getCircuitOrigins(width, height, CIRCUIT_GRID)

    return origins.map((origin, index) => ({
      id: index,
      d: buildManhattanPath(
        origin.x,
        origin.y,
        endX,
        endY,
        index % 2 === 0
      ),
      color: colors[index % colors.length],
      delay: index * 0.06,
    }))
  }, [size, cursor.x, cursor.y])

  const centerFadeMask =
    "radial-gradient(ellipse 72% 58% at 50% 46%, transparent 0%, transparent 22%, rgba(0,0,0,0.18) 32%, rgba(0,0,0,0.55) 44%, rgba(0,0,0,0.92) 58%, #000 100%)"

  return (
    <svg
      className="absolute inset-0 h-full w-full pointer-events-none [mask-image:var(--circuit-fade)] [-webkit-mask-image:var(--circuit-fade)] [mask-size:100%_100%] [mask-position:center] [mask-repeat:no-repeat]"
      style={{ ["--circuit-fade" as string]: centerFadeMask }}
      aria-hidden
    >
      <defs>
        {circuits.map((circuit) => (
          <linearGradient
            key={`grad-${circuit.id}`}
            id={`circuit-gradient-${circuit.id}`}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={circuit.color} stopOpacity="0" />
            <stop offset="30%" stopColor={circuit.color} stopOpacity="0.8" />
            <stop offset="50%" stopColor={circuit.color} stopOpacity="1" />
            <stop offset="70%" stopColor={circuit.color} stopOpacity="0.8" />
            <stop offset="100%" stopColor={circuit.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {circuits.map((circuit) => (
        <g key={circuit.id}>
          <motion.path
            d={circuit.d}
            fill="none"
            stroke={circuit.color}
            strokeWidth="4"
            strokeLinecap="round"
            filter="blur(4px)"
            animate={{ strokeOpacity: [0.12, 0.28, 0.12] }}
            transition={{
              duration: 2.4,
              delay: circuit.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.path
            d={circuit.d}
            fill="none"
            stroke={`url(#circuit-gradient-${circuit.id})`}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ strokeOpacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 2.4,
              delay: circuit.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </g>
      ))}
    </svg>
  )
}

function AnimatedCounter({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [isInView, target, duration])

  return <span ref={ref}>{count}</span>
}

export function Hero() {
  const heroSectionRef = useRef<HTMLElement | null>(null)
  const circuitPlaneRef = useRef<HTMLDivElement | null>(null)

  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isError, setIsError] = useState(false)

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }

  return (
    <section
      ref={heroSectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div ref={circuitPlaneRef} className="absolute inset-0 bg-cream">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 55% at 80% 20%, rgba(26,127,116,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 60% 45% at 10% 80%, rgba(232,160,32,0.10) 0%, transparent 70%)
            `
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(#d6cfc0 1px, transparent 1px),
              linear-gradient(90deg, #d6cfc0 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px'
          }}
        />

        {/* Circuit lines (siguen al cursor dentro del hero) */}
        <CircuitLines
          heroSectionRef={heroSectionRef}
          circuitPlaneRef={circuitPlaneRef}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-6 text-center py-20"
      >
        {/* Tag */}
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 bg-amber text-ink px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-8">
            Hecho para docentes colombianos
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight text-ink text-balance"
        >
          Deja de perder tiempo
          <br />
          en el <em
            className="not-italic text-teal"
            style={{ display: 'inline-block', transform: 'skewX(15deg)' }}
          >
            desorden
          </em> académico
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="mt-6 text-lg sm:text-xl font-light max-w-2xl mx-auto text-pretty text-[#6b7a90] dark:text-[#8fa3b8]"
        >
          Aula es tu espacio docente con IA: organiza clases, calificaciones y documentos
          en un solo lugar — sin Excel perdido, sin Drive caótico.
        </motion.p>

        {/* Form */}
        <motion.div variants={itemVariants} className="mt-10">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`h-12 rounded-lg border-2 bg-white px-5 text-ink transition-all placeholder:text-[rgba(107,122,144,0.55)] focus-visible:border-teal focus-visible:ring-teal dark:placeholder:text-[rgba(143,163,184,0.55)] ${isError ? "border-destructive animate-shake" : "border-[#d6cfc0] dark:border-[rgba(255,255,255,0.12)]"
                  }`}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="h-12 px-6 bg-teal hover:bg-teal/90 text-white font-semibold rounded-lg transition-all group"
              >
                <span>Quiero acceso anticipado</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 bg-teal text-white px-8 py-4 rounded-xl font-semibold"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>¡Listo! Te avisamos cuando abra el beta 🎉</span>
            </motion.div>
          )}
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-4 text-sm text-[#6b7a90] dark:text-[#8fa3b8]"
        >
          Gratis durante la beta. Sin tarjeta de crédito.
        </motion.p>

        {/* Counter Bar */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-wrap justify-center gap-8 sm:gap-12"
        >
          <div className="text-center">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              <AnimatedCounter target={47} />
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground tracking-wide mt-1">
              docentes en lista de espera
            </div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink">3</div>
            <div className="text-xs sm:text-sm text-muted-foreground tracking-wide mt-1">
              horas ahorradas por semana
            </div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink">1</div>
            <div className="text-xs sm:text-sm text-muted-foreground tracking-wide mt-1">
              solo app, no 4
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-[#d6cfc0] p-2 dark:border-[rgba(255,255,255,0.1)]"
        >
          <div
            className="h-2 w-1 rounded-full bg-[#6b7a90] dark:bg-[#8fa3b8]"
            aria-hidden
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
