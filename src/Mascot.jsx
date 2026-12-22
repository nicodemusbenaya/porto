import { useEffect, useRef } from 'react'

const FRAMES = 19
const REST = 9
const src = (i) => `/3d/hero/${String(i).padStart(2, '0')}.webp`

/*
  The mascot is a real 3D model, pre-rendered at 19 angles. It turns towards
  the pointer, or follows a horizontal drag on touch. The resting frame is a
  plain image, so it shows at once and stays put for reduced motion.
*/
export default function Mascot({ alt }) {
  const canvas = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    const el = canvas.current
    const host = el.closest('section')
    const ctx = el.getContext('2d')
    let images = []
    let raf = 0
    let alive = true
    let shown = -1
    let angle = REST
    let target = REST
    let drag = null

    const tick = () => {
      angle += (target - angle) * 0.14
      const i = Math.round(angle)
      if (i !== shown) {
        ctx.clearRect(0, 0, el.width, el.height)
        ctx.drawImage(images[i], 0, 0)
        shown = i
      }
      raf = Math.abs(target - angle) > 0.05 ? requestAnimationFrame(tick) : 0
    }
    const turn = (t) => {
      target = Math.max(0, Math.min(FRAMES - 1, t))
      if (images.length && !raf) raf = requestAnimationFrame(tick)
    }
    const move = (e) => {
      if (e.pointerType === 'mouse') {
        const box = el.getBoundingClientRect()
        turn(REST + ((e.clientX - box.left - box.width / 2) / (window.innerWidth / 2)) * REST)
      } else if (drag) {
        turn(drag.from + ((e.clientX - drag.x) / el.clientWidth) * FRAMES)
      }
    }
    const down = (e) => { if (e.pointerType !== 'mouse') drag = { x: e.clientX, from: target } }
    const up = () => { drag = null }

    const load = async () => {
      const list = Array.from({ length: FRAMES }, (_, i) => Object.assign(new Image(), { src: src(i) }))
      try {
        await Promise.all(list.map((img) => img.decode()))
      } catch {
        return // keep the still image
      }
      if (!alive) return
      images = list
      el.previousElementSibling.style.visibility = 'hidden'
      turn(target)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })

    host.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.removeEventListener('load', load)
      host.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="mascot" role="img" aria-label={alt}>
      <img src={src(REST)} alt="" width="900" height="900" fetchPriority="high" />
      <canvas ref={canvas} width="900" height="900" />
    </div>
  )
}
