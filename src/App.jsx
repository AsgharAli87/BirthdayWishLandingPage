import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import cakeImage from '../assets/cake.png'
import CakeInteractiveOverlay from './components/CakeInteractiveOverlay'
import './App.css'

function App() {
  const [introStage, setIntroStage] = useState(0)
  const [typedTitle, setTypedTitle] = useState('')
  const fullIntroTitle = 'Happy Birthday Muddasir Ali'
  const hasTypedIntroRef = useRef(false)
  const TYPE_SPEED_MS = 150
  const STAGE3_START_MS = 1760
  const STAGE4_START_MS = STAGE3_START_MS + fullIntroTitle.length * TYPE_SPEED_MS + 900
  const STAGE5_START_MS = STAGE4_START_MS + 7200
  const glowItems = Array.from({ length: 18 }, (_, index) => index)
  const burstOneItems = Array.from({ length: 90 }, (_, index) => index)
  const burstTwoItems = Array.from({ length: 90 }, (_, index) => index)
  const balloonItems = [
    { x: '10%', delay: '0.05s', dur: '5.8s', hue: 8, size: 0.88 },
    { x: '21%', delay: '0.2s', dur: '6.1s', hue: 38, size: 1 },
    { x: '32%', delay: '0.32s', dur: '5.7s', hue: 330, size: 0.9 },
    { x: '44%', delay: '0.14s', dur: '6.3s', hue: 196, size: 1.05 },
    { x: '56%', delay: '0.28s', dur: '5.9s', hue: 52, size: 0.92 },
    { x: '67%', delay: '0.1s', dur: '6.4s', hue: 24, size: 1.08 },
    { x: '79%', delay: '0.36s', dur: '5.6s', hue: 282, size: 0.86 },
    { x: '90%', delay: '0.22s', dur: '6.2s', hue: 204, size: 0.98 },
  ]

  useEffect(() => {
    const timerOne = setTimeout(() => setIntroStage(1), 140)
    const timerTwo = setTimeout(() => setIntroStage(2), 940)
    const timerThree = setTimeout(() => setIntroStage(3), STAGE3_START_MS)
    const timerFour = setTimeout(() => setIntroStage(4), STAGE4_START_MS)
    const timerFive = setTimeout(() => setIntroStage(5), STAGE5_START_MS)

    return () => {
      clearTimeout(timerOne)
      clearTimeout(timerTwo)
      clearTimeout(timerThree)
      clearTimeout(timerFour)
      clearTimeout(timerFive)
    }
  }, [])

  useEffect(() => {
    if (introStage < 3) {
      setTypedTitle('')
      hasTypedIntroRef.current = false
      return
    }

    if (introStage !== 3 || hasTypedIntroRef.current) {
      return
    }

    hasTypedIntroRef.current = true
    setTypedTitle('')

    let charIndex = 0
    const typeTimer = setInterval(() => {
      charIndex += 1
      setTypedTitle(fullIntroTitle.slice(0, charIndex))

      if (charIndex >= fullIntroTitle.length) {
        clearInterval(typeTimer)
      }
    }, TYPE_SPEED_MS)

    return () => clearInterval(typeTimer)
  }, [introStage])

  const renderBurst = (items, prefix, sideOffset) =>
    items.map((item) => {
      const angle = ((item * 17 + sideOffset) % 360) * (Math.PI / 180)
      const distance = 130 + ((item * 21) % 210)

      return (
        <span
          key={`${prefix}-${item}`}
          className="confetti"
          style={{
            '--dx': `${Math.cos(angle) * distance}px`,
            '--dy': `${Math.sin(angle) * distance}px`,
            '--delay': `${(item % 8) * 0.018}s`,
            '--dur': `${0.84 + ((item % 5) * 0.11)}s`,
            '--hue': `${28 + ((item * 37) % 130)}`,
            '--size': `${7 + (item % 5)}px`,
            '--spin': `${(item % 2 === 0 ? 1 : -1) * (180 + item * 6)}deg`,
          }}
        />
      )
    })

  return (
    <main className="cake-stage">
      {introStage < 5 && (
        <div className="landing-overlay" aria-hidden="true">
          <div className="atmosphere intro-atmosphere" aria-hidden="true">
            {glowItems.map((item) => (
              <span
                key={`intro-glow-${item}`}
                className="glow-dot"
                style={{
                  '--x': `${8 + ((item * 9) % 84)}%`,
                  '--delay': `${item * 0.25}s`,
                  '--duration': `${6.8 + (item % 4) * 0.85}s`,
                  '--size': `${8 + (item % 5) * 2.8}px`,
                  '--alpha': `${0.28 + (item % 4) * 0.13}`,
                  '--drift': `${(item % 2 === 0 ? 1 : -1) * (14 + (item % 5) * 5)}px`,
                }}
              />
            ))}
          </div>

          <div className={`burst burst-one ${introStage >= 1 ? 'active' : ''}`}>
            {renderBurst(burstOneItems, 'burst-one', 96)}
          </div>
          <div className={`burst burst-two ${introStage >= 2 ? 'active' : ''}`}>
            {renderBurst(burstTwoItems, 'burst-two', 262)}
          </div>

          <div className={`intro-title ${introStage >= 3 ? 'show' : ''}`}>
            <span className="type-line">{typedTitle}</span>
            <span className="type-caret" aria-hidden="true" />
          </div>

          <div className={`balloon-layer ${introStage >= 4 ? 'show' : ''}`}>
            {balloonItems.map((balloon, index) => (
              <span
                key={`balloon-${index}`}
                className="balloon"
                style={{
                  '--x': balloon.x,
                  '--delay': balloon.delay,
                  '--dur': balloon.dur,
                  '--hue': balloon.hue,
                  '--scale': balloon.size,
                  '--center-shift': `${50 - Number.parseFloat(balloon.x)}vw`,
                  '--pop-delay': `${
                    Number.parseFloat(balloon.delay) + Number.parseFloat(balloon.dur) - 0.48
                  }s`,
                }}
              >
                <span className="balloon-knot" />
                <span className="balloon-string" />
                <span className="balloon-pop" aria-hidden="true">
                  {Array.from({ length: 10 }, (_, popIndex) => (
                    <i
                      key={`balloon-${index}-pop-${popIndex}`}
                      style={{
                        '--pop-angle': `${popIndex * 36}deg`,
                        '--pop-distance': `${20 + (popIndex % 4) * 10}px`,
                        '--pop-size': `${4 + (popIndex % 3)}px`,
                        '--pop-dur': `${0.45 + (popIndex % 3) * 0.1}s`,
                      }}
                    />
                  ))}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {introStage >= 5 && (
        <>
          <div className="cake-entry-blast" aria-hidden="true">
            <div className="burst burst-one active">
              {renderBurst(burstOneItems, 'cake-entry-left', 118)}
            </div>
            <div className="burst burst-two active">
              {renderBurst(burstTwoItems, 'cake-entry-right', 284)}
            </div>
          </div>

          <div className="atmosphere" aria-hidden="true">
            {glowItems.map((item) => (
              <span
                key={item}
                className="glow-dot"
                style={{
                  '--x': `${8 + ((item * 9) % 84)}%`,
                  '--delay': `${item * 0.25}s`,
                  '--duration': `${6.8 + (item % 4) * 0.85}s`,
                  '--size': `${8 + (item % 5) * 2.8}px`,
                  '--alpha': `${0.28 + (item % 4) * 0.13}`,
                  '--drift': `${(item % 2 === 0 ? 1 : -1) * (14 + (item % 5) * 5)}px`,
                }}
              />
            ))}
          </div>

          <motion.section
            className="cake-showcase"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <div className="cake-scene" role="img" aria-label="3D birthday cake">
              <div className="soft-light" />
              <div className="cake-shadow" />
              <CakeInteractiveOverlay src={cakeImage} />
            </div>

            <div className="wish-card">
              <p>
                Happy Birthday, Muddasir. May your days be filled with joy, your
                heart with peace, and your year with endless success.
              </p>
              <p>From Asghr Ali</p>
            </div>
          </motion.section>
        </>
      )}
    </main>
  )
}

export default App
