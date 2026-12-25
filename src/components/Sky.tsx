import { motion, useScroll, useTransform } from 'framer-motion'
import './Sky.css'

// Same stars on every visit, without storing a list of them.
const stars = Array.from({ length: 150 }, (_, i) => {
  const rand = (n: number) => {
    const x = Math.sin((i + 1) * n) * 43758.5453
    return x - Math.floor(x)
  }
  const x = rand(12.9898) * 100
  // Keep the bright stars near the edges, away from the text.
  const edge = x < 4 || x > 74
  return {
    x,
    y: rand(78.233) ** 1.4 * 100,
    r: edge ? 0.6 + rand(39.425) * 1.4 : 0.6,
    o: edge ? 0.4 + rand(4.137) * 0.6 : 0.3,
  }
})

// One tall sky behind the whole site. The page starts at the sunrise on the
// horizon and climbs through it to the stars as you scroll.
export default function Sky() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.12, 0.5, 1], ['-68.75%', '-55%', '-30%', '0%'])

  return (
    <div className="sky" aria-hidden="true">
      <motion.div className="sky-tall" style={{ y }}>
        <div className="sky-stars">
          {stars.map((s, i) => (
            <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, opacity: s.o }} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
