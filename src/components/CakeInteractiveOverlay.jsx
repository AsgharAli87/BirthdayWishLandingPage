import { useMemo } from 'react'
import './CakeInteractiveOverlay.css'

function CakeInteractiveOverlay({ src }) {
  const sparkleItems = useMemo(
    () => [
      { x: '14%', y: '24%', delay: '0s', size: 0.9 },
      { x: '85%', y: '26%', delay: '0.4s', size: 1 },
      { x: '8%', y: '56%', delay: '0.75s', size: 0.8 },
      { x: '91%', y: '58%', delay: '1.15s', size: 0.92 },
      { x: '30%', y: '10%', delay: '1.45s', size: 0.78 },
      { x: '70%', y: '12%', delay: '1.8s', size: 0.85 },
      { x: '20%', y: '38%', delay: '0.22s', size: 0.74 },
      { x: '79%', y: '40%', delay: '1.02s', size: 0.76 },
      { x: '40%', y: '18%', delay: '2.1s', size: 0.68 },
      { x: '59%', y: '17%', delay: '1.62s', size: 0.72 },
      { x: '11%', y: '74%', delay: '0.95s', size: 0.66 },
      { x: '88%', y: '76%', delay: '1.34s', size: 0.7 },
      { x: '27%', y: '66%', delay: '2.3s', size: 0.8 },
      { x: '72%', y: '68%', delay: '2.55s', size: 0.82 },
    ],
    []
  )

  return (
    <div className="cake-image-wrap interactive-cake" aria-hidden="true">
      <img className="cake-image" src={src} alt="" draggable="false" />

      <div className="cake-sparkles" aria-hidden="true">
        {sparkleItems.map((sparkle, index) => (
          <span
            key={`sparkle-${index}`}
            className="cake-twinkle"
            style={{
              '--x': sparkle.x,
              '--y': sparkle.y,
              '--delay': sparkle.delay,
              '--size': sparkle.size,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default CakeInteractiveOverlay
