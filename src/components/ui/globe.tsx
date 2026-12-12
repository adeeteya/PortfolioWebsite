"use client"

import createGlobe, { COBEOptions } from "cobe"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

export function Globe({
  className,
  config,
}: {
  className?: string
  config: COBEOptions,
  theme?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  const [size, setSize] = useState(0)

  const r = useSpring(0, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  })

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      if (value !== null) {
        canvasRef.current.classList.remove("cursor-grab");
        canvasRef.current.classList.add("cursor-grabbing");
      } else {
        canvasRef.current.classList.remove("cursor-grabbing");
        canvasRef.current.classList.add("cursor-grab");
      }
    }
  }

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      pointerInteractionMovement.current = delta
      r.set(delta / 200)
    }
  }

  const onResize = useCallback(() => {
    if (canvasRef.current) {
      const newSize = canvasRef.current.offsetWidth;
      if (newSize !== size) {
        setSize(newSize);
      }
    }
  }, [size]);


  useEffect(() => {
    onResize();
    window.addEventListener("resize", onResize)

    const canvas = canvasRef.current
    if (!canvas || !size) {
      return () => window.removeEventListener("resize", onResize)
    }

    canvas.classList.add("cursor-grab")
    const globe = createGlobe(canvas, {
      ...config,
      width: size * config.devicePixelRatio,
      height: size * config.devicePixelRatio,
    })
    let phi = config.phi
    let frame: number
    const render = () => {
      if (pointerInteracting.current === null) phi += 0.005
      globe.update({ phi: phi + r.get() })
      frame = requestAnimationFrame(render)
    }
    render()
    canvas.style.opacity = "1"

    return () => {
      cancelAnimationFrame(frame)
      globe.destroy()
      window.removeEventListener("resize", onResize)
    }
  }, [size, config, r, onResize])

  return (
    <div
      className={cn(
        "absolute mx-auto aspect-[1/1] w-full max-w-[600px]",
        "inset-0 md:inset-auto lg:bottom-[-120px]",
        className,
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]",
        )}
        ref={canvasRef}
        onPointerDown={e =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={e => updateMovement(e.clientX)}
        onTouchMove={e =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  )
}
