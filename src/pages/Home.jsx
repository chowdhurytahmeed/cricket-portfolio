import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const SECTIONS = [
  { id: 'about',      label: 'About Me',   color: '#2196F3', position: { left: '15%', top: '52%' } },
  { id: 'projects',   label: 'Projects',   color: '#9C27B0', position: { left: '32%', top: '46%' } },
  { id: 'experience', label: 'Experience', color: '#FF5722', position: { left: '50%', top: '43%' } },
  { id: 'skills',     label: 'Skills',     color: '#4CAF50', position: { left: '68%', top: '46%' } },
  { id: 'game',       label: '🏏 Play!',   color: '#FFD700', position: { left: '85%', top: '52%' } },
]

export default function Home() {
  const [selected, setSelected] = useState(null)
  const [bowling, setBowling] = useState(false)
  const [ballPos, setBallPos] = useState({ x: '50%', y: '38%' })
  const [showBall, setShowBall] = useState(false)
  const [hitText, setHitText] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [score, setScore] = useState(0)
  const navigate = useNavigate()

  function selectFielder(section) {
    if (bowling) return
    setSelected(section)
  }

  async function bowl() {
    if (!selected || bowling) return
    setBowling(true)
    setShowBall(true)
    setBallPos({ x: '50%', y: '38%' })

    await delay(100)
    setBallPos({ x: '50%', y: '62%' })
    await delay(600)

    setBallPos({ x: selected.position.left, y: selected.position.top })
    await delay(500)

    setShowBall(false)
    setScore(s => s + 6)
    setHitText('SIX! 🏏')
    await delay(300)
    setShowModal(true)
    setBowling(false)
    setHitText('')
  }

  function delay(ms) {
    return new Promise(res => setTimeout(res, ms))
  }

  function closeModal() {
    setShowModal(false)
    setSelected(null)
  }

  function goToSection() {
    if (selected?.id === 'game') {
      navigate('/game')
    } else {
      navigate('/' + selected?.id)
    }
  }

  return (
    <div style={styles.page}>

      {/* Sky */}
      <div style={styles.sky}>
        <div style={{ ...styles.cloud, left: '8%',  top: '12%', width: 100 }} />
        <div style={{ ...styles.cloud, left: '20%', top: '18%', width: 60  }} />
        <div style={{ ...styles.cloud, right:'10%', top: '10%', width: 120 }} />
        <div style={{ ...styles.cloud, right:'22%', top: '20%', width: 70  }} />
      </div>

      {/* Scoreboard */}
      <div style={styles.scoreboard}>
        <div style={styles.scoreLabel}>TAHMEED CHOWDHURY</div>
        <div style={styles.scoreValue}>{String(score).padStart(3, '0')}</div>
      </div>

      {/* Field */}
      <div style={styles.field}>

        {/* Pitch */}
        <div style={styles.pitch} />

        {/* Stumps at batter end */}
        <div style={styles.stumpsWrap}>
          {[0,1,2].map(i => (
            <div key={i} style={{ ...styles.stump, left: i * 10 }} />
          ))}
        </div>

        {/* Crowd */}
        <div style={styles.crowdRow}>
          {Array.from({ length: 50 }).map((_, i) => (
            <div key={i} style={{
              ...styles.crowdDot,
              background: ['#e76f51','#2196F3','#9C27B0','#4CAF50','#FFD700','#FF5722'][i % 6],
              marginTop: i % 3 === 0 ? 0 : 8,
            }} />
          ))}
        </div>

        {/* Fielders */}
        {SECTIONS.map(section => (
          <button
            key={section.id}
            onClick={() => selectFielder(section)}
            style={{
              ...styles.fielder,
              left: section.position.left,
              top: section.position.top,
              outline: selected?.id === section.id ? `3px solid #FFD700` : 'none',
              outlineOffset: 4,
              borderRadius: 8,
            }}
          >
            <div style={styles.fielderHead} />
            <div style={{ ...styles.fielderShirt, background: section.color }} />
            <div style={{
              ...styles.fielderLabel,
              background: selected?.id === section.id ? section.color : 'rgba(0,0,0,0.7)'
            }}>
              {section.label}
            </div>
          </button>
        ))}

        {/* Ball */}
        <AnimatePresence>
          {showBall && (
            <motion.div
              style={styles.ball}
              animate={{ left: ballPos.x, top: ballPos.y }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          )}
        </AnimatePresence>

        {/* Hit text */}
        <AnimatePresence>
          {hitText && (
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: -30 }}
              exit={{ opacity: 0 }}
              style={styles.hitText}
            >
              {hitText}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Batter */}
        <div style={styles.batterWrap}>
          <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
            <circle cx="25" cy="10" r="10" fill="#f4a261" stroke="#e76f51" strokeWidth="1.5"/>
            <rect x="11" y="22" width="28" height="26" rx="4" fill="#FFD700"/>
            <rect x="13" y="48" width="10" height="16" rx="3" fill="white"/>
            <rect x="27" y="48" width="10" height="16" rx="3" fill="white"/>
            <line x1="11" y1="27" x2="0" y2="44" stroke="#f4a261" strokeWidth="5" strokeLinecap="round"/>
            <rect x="33" y="26" width="7" height="30" rx="3" fill="#c8a96e" stroke="#8B5E3C" strokeWidth="1"/>
          </svg>
        </div>

        {/* Bowler */}
        <div style={styles.bowlerWrap}>
          <svg width="38" height="65" viewBox="0 0 38 65" fill="none">
            <circle cx="19" cy="10" r="9" fill="#f4a261" stroke="#e76f51" strokeWidth="1.5"/>
            <rect x="8" y="20" width="22" height="24" rx="4" fill="#2196F3"/>
            <rect x="10" y="44" width="8" height="14" rx="3" fill="white"/>
            <rect x="20" y="44" width="8" height="14" rx="3" fill="white"/>
            <line x1="8" y1="24" x2="0" y2="38" stroke="#f4a261" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Bowl button */}
        <button
          onClick={bowl}
          disabled={!selected || bowling}
          style={{
            ...styles.bowlBtn,
            opacity: !selected || bowling ? 0.5 : 1,
            cursor: !selected || bowling ? 'not-allowed' : 'pointer',
          }}
        >
          {bowling ? 'Bowling...' : selected ? `Bowl to ${selected.label}` : 'Select a fielder first'}
        </button>

      </div>

      {/* Navigation Modal */}
      <AnimatePresence>
        {showModal && selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.modalOverlay}
          >
            <motion.div
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 40 }}
              style={styles.modal}
            >
              <div style={{ fontSize: 40, marginBottom: 8 }}>🏏</div>
              <h2 style={{ color: selected.color, fontSize: 24, marginBottom: 8 }}>
                {selected.label}
              </h2>
              <p style={{ color: '#ccc', marginBottom: 24, textAlign: 'center' }}>
                {selected.id === 'about'      && "Learn who I am and what drives me."}
                {selected.id === 'projects'   && "Browse my work and side projects."}
                {selected.id === 'experience' && "My professional journey and roles."}
                {selected.id === 'skills'     && "Technologies and tools I use."}
                {selected.id === 'game'       && "Fancy a knock? Play cricket!"}
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={goToSection} style={{ ...styles.modalBtn, background: selected.color, color: '#111' }}>
                  Let's go →
                </button>
                <button onClick={closeModal} style={{ ...styles.modalBtn, background: 'rgba(255,255,255,0.1)', color: 'white' }}>
                  Stay here
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

const styles = {
  page: {
    width: '100vw', height: '100vh',
    display: 'flex', flexDirection: 'column',
    fontFamily: 'sans-serif', overflow: 'hidden',
    background: '#6DB6E8',
  },
  sky: {
    height: '35%', position: 'relative',
    background: 'linear-gradient(180deg, #87CEEB 0%, #6DB6E8 100%)',
  },
  cloud: {
    position: 'absolute', height: 28,
    background: 'white', borderRadius: 50,
    opacity: 0.9,
  },
  scoreboard: {
    position: 'absolute', top: 16, left: '50%',
    transform: 'translateX(-50%)',
    background: '#1a1a2e', border: '2px solid #555',
    borderRadius: 6, padding: '6px 24px',
    textAlign: 'center', zIndex: 10,
  },
  scoreLabel: { color: '#FFD700', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase' },
  scoreValue: { color: '#00ff88', fontSize: 26, fontFamily: 'monospace', fontWeight: 700 },
  field: {
    flex: 1, position: 'relative',
    background: 'linear-gradient(180deg, #4a9b3e 0%, #3d8a32 100%)',
  },
  pitch: {
    position: 'absolute', bottom: 60, left: '50%',
    transform: 'translateX(-50%)',
    width: 80, height: 220,
    background: '#c8a96e', borderRadius: 6,
    clipPath: 'polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)',
  },
  stumpsWrap: {
    position: 'absolute', bottom: 62, left: '50%',
    transform: 'translateX(-50%)',
    width: 26, height: 22,
  },
  stump: {
    position: 'absolute', bottom: 0,
    width: 4, height: 22,
    background: '#ddd', borderRadius: '2px 2px 0 0',
  },
  crowdRow: {
    position: 'absolute', top: 0,
    width: '100%', height: 40,
    display: 'flex', justifyContent: 'center',
    alignItems: 'flex-end', gap: 2, paddingBottom: 4,
    background: 'rgba(0,0,0,0.15)',
  },
  crowdDot: {
    width: 20, height: 20, borderRadius: '50%',
  },
  fielder: {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: 2,
    background: 'none', border: 'none',
    cursor: 'pointer', padding: 4,
    transition: 'transform 0.15s',
  },
  fielderHead: {
    width: 18, height: 18, borderRadius: '50%',
    background: '#f4a261', border: '2px solid #e76f51',
  },
  fielderShirt: {
    width: 22, height: 20, borderRadius: '3px 3px 0 0',
  },
  fielderLabel: {
    color: 'white', fontSize: 10, fontWeight: 700,
    padding: '2px 8px', borderRadius: 8,
    whiteSpace: 'nowrap', transition: 'background 0.2s',
  },
  ball: {
    position: 'absolute',
    width: 14, height: 14,
    background: '#d62828', borderRadius: '50%',
    border: '2px solid #a01010',
    transform: 'translate(-50%, -50%)',
    zIndex: 20,
  },
  hitText: {
    position: 'absolute',
    top: '45%', left: '50%',
    transform: 'translate(-50%, -50%)',
    color: '#FFD700', fontSize: 32,
    fontWeight: 700, zIndex: 30,
    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
    pointerEvents: 'none',
  },
  batterWrap: {
    position: 'absolute', bottom: 60,
    left: '50%', transform: 'translateX(-50%)',
    zIndex: 5,
  },
  bowlerWrap: {
    position: 'absolute', top: '44%',
    left: '50%', transform: 'translateX(-50%)',
    zIndex: 5,
  },
  bowlBtn: {
    position: 'absolute', bottom: 16,
    left: '50%', transform: 'translateX(-50%)',
    background: '#FFD700', color: '#111',
    border: 'none', borderRadius: 24,
    padding: '10px 28px', fontSize: 14,
    fontWeight: 700, letterSpacing: 1,
    boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
    transition: 'opacity 0.2s',
    whiteSpace: 'nowrap',
  },
  modalOverlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center', zIndex: 100,
  },
  modal: {
    background: '#1a1a2e', borderRadius: 16,
    padding: '36px 40px',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', maxWidth: 340,
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
  },
  modalBtn: {
    border: 'none', borderRadius: 20,
    padding: '10px 24px', fontSize: 14,
    fontWeight: 700, cursor: 'pointer',
  },
}