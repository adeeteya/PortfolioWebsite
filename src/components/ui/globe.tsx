

"use client"

import createGlobe, { COBEOptions } from "cobe"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

export function Globe({
  className,
  config,
  theme,
}: {
  className?: string
  config: COBEOptions,
  theme?: string
}) {
  let phi = 0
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

  const onRender = useCallback(
    (state: Record<string, any>) => {
      if (!pointerInteracting.current) phi += 0.005
      state.phi = phi + r.get()
      state.width = size * 2
      state.height = size * 2
    },
    [r, size],
  )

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

    let globe: ReturnType<typeof createGlobe> | undefined;
    if (canvasRef.current) {
        canvasRef.current.classList.add("cursor-grab");
        globe = createGlobe(canvasRef.current, {
            ...config,
            width: size * 2,
            height: size * 2,
            onRender,
        })
        setTimeout(() => {
          if (canvasRef.current) {
            canvasRef.current.style.opacity = "1"
          }
        })
    }

    return () => {
        if(globe) globe.destroy();
        window.removeEventListener("resize", onResize);
    }
  }, [size, config, onRender, onResize])

  return (
    <div
      className={cn(
        "absolute mx-auto aspect-[1/1] w-full max-w-[600px]",
        "inset-0 md:inset-auto md:bottom-[-80px] lg:bottom-[-120px]",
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

    

