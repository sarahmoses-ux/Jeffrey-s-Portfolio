import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export function Wireframe() {
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    function draw() {
      if (!canvas || !ctx) return
      const { clientWidth: width, clientHeight: height } = canvas
      const ratio = Math.min(devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.scale(ratio, ratio)
      const scale = Math.min(width, height) * 0.27
      const turn = Math.PI * 2

      function point(u: number, v: number) {
        const radius = 1.05 + 0.44 * Math.cos(v)
        const x = radius * Math.cos(u)
        const y = radius * Math.sin(u)
        const z = 0.44 * Math.sin(v)
        const tilt = y * 0.57 - z * 0.82
        const depth = y * 0.82 + z * 0.57
        const perspective = 3.8 / (3.8 - depth)
        return [
          width * 0.50 + (x * 0.78 + tilt * 0.63) * scale * perspective,
          height * 0.49 + (tilt * 0.78 - x * 0.63) * scale * perspective,
        ] as const
      }

      ctx.lineWidth = 0.75
      for (const [count, samples, around] of [[64, 40, false], [22, 110, true]] as const) {
        for (let line = 0; line < count; line++) {
          ctx.beginPath()
          for (let step = 0; step <= samples; step++) {
            const fixed = line / count * turn
            const sweep = step / samples * turn
            const [x, y] = around ? point(sweep, fixed) : point(fixed, sweep)
            if (step === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          const alpha = around ? 0.25 : 0.18 + 0.48 * (line / count) ** 2
          ctx.strokeStyle = `rgba(212, 249, 77, ${alpha})`
          ctx.stroke()
        }
      }
    }

    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    draw()
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="hero-art" data-paused={paused} aria-hidden="true">
        <div className="art-grid" />
        <canvas ref={ref} />
        <i className="cross top-cross" /><i className="cross bottom-cross" />
      </div>
      <button
        type="button"
        className="hero-motion-toggle"
        aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
        title={paused ? 'Play hero animation' : 'Pause hero animation'}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
    </>
  )
}
