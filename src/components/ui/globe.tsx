"use client"

import { useEffect, useRef, useState } from "react"
import { useSettledInView } from "@/hooks/use-settled-in-view"
import { useSpring } from "framer-motion"

const radians = Math.PI / 180
const tilt = 17 * radians
const sinTilt = Math.sin(tilt)
const cosTilt = Math.cos(tilt)

function point(latitude: number, longitude: number) {
  const lat = latitude * radians
  const lon = longitude * radians
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  }
}

const markers = [
  point(37.7749, -122.4194), // San Francisco
  point(13.0827, 80.2707), // Chennai
]

// Sample COBE's equirectangular land mask once. See public/globe-map-LICENSE.txt.
function sampleLand(image: HTMLImageElement) {
  const mask = document.createElement("canvas")
  mask.width = image.width
  mask.height = image.height
  const ctx = mask.getContext("2d", { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0)
  const { data } = ctx.getImageData(0, 0, mask.width, mask.height)
  const land = []
  // A Fibonacci lattice keeps the dots evenly spaced near the poles.
  const count = 16000
  for (let i = 0; i < count; i++) {
    const lat = Math.asin(1 - 2 * (i + 0.5) / count) / radians
    const lon = (i * 137.507764) % 360 - 180
    const x = Math.floor((lon + 180) / 360 * mask.width)
    const y = Math.floor((90 - lat) / 180 * mask.height)
    if (data[4 * (y * mask.width + x)]) land.push(point(lat, lon))
  }
  return land
}

export function Globe({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useSettledInView(canvasRef)
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const dragStart = useRef<number | null>(null)
  const rotation = useRef(115 * radians)
  const offset = useSpring(0, { stiffness: 100, damping: 20, mass: 0.5 })
  const land = useRef<ReturnType<typeof sampleLand> | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !inView) return

    const center = canvas.width / 2
    const radius = center * 0.8
    let frame: number
    let last = 0

    const draw = (now: number) => {
      if (!reducedMotion) frame = requestAnimationFrame(draw)
      // Keep the slow background rotation at 30 fps and dragging at display rate.
      if (!reducedMotion && dragStart.current === null && now - last < 32) return
      if (!reducedMotion && dragStart.current === null && last) {
        rotation.current += Math.min(now - last, 100) * 0.0003
      }
      last = now
      const angle = rotation.current + offset.get()
      const sin = Math.sin(angle)
      const cos = Math.cos(angle)
      ctx.clearRect(0, 0, center * 2, center * 2)
      ctx.fillStyle = dark ? "#777" : "#555"
      for (const { x, y, z } of land.current ?? []) {
        const depth = z * cos - x * sin
        if (depth * cosTilt + y * sinTilt <= 0) continue
        const px = center + radius * (x * cos + z * sin)
        const py = center - radius * (y * cosTilt - depth * sinTilt)
        ctx.fillRect(px - 1, py - 1, 2, 2)
      }
      ctx.fillStyle = "#fb6415"
      for (const { x, y, z } of markers) {
        const depth = z * cos - x * sin
        if (depth * cosTilt + y * sinTilt <= 0) continue
        ctx.beginPath()
        ctx.arc(center + radius * (x * cos + z * sin),
          center - radius * (y * cosTilt - depth * sinTilt), 6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const image = new Image()
    if (!land.current) {
      image.onload = () => {
        land.current = sampleLand(image)
        if (reducedMotion) draw(performance.now())
      }
      image.src = "/globe-map.png"
    }
    frame = requestAnimationFrame(draw)
    const unsubscribe = reducedMotion ? offset.on("change", () => draw(performance.now())) : undefined
    return () => {
      unsubscribe?.()
      image.onload = null
      cancelAnimationFrame(frame)
    }
  }, [dark, inView, offset, reducedMotion])

  return (
    <div className="absolute mx-auto aspect-square w-full max-w-[600px] inset-0 md:inset-auto lg:bottom-[-120px]">
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="size-full cursor-grab active:cursor-grabbing touch-pan-y transition-opacity duration-300"
        style={{
          opacity: inView ? 1 : 0,
          background: dark
            ? "radial-gradient(circle closest-side, #080808 66%, #222 77%, #ddd 80%, #fff2 81%, transparent 88%)"
            : "radial-gradient(circle closest-side, #fff 66%, #eee 77%, #999 80%, #0001 81%, transparent 88%)",
        }}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId)
          dragStart.current = event.clientX - offset.get() * 200
        }}
        onPointerMove={event => {
          if (dragStart.current !== null) offset.set((event.clientX - dragStart.current) / 200)
        }}
        onLostPointerCapture={() => { dragStart.current = null }}
      />
    </div>
  )
}
