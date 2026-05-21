import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const SKILLS = [
  { name: 'Python',         level: 90, color: '#3776AB', icon: '🐍' },
  { name: 'TypeScript',     level: 85, color: '#3178C6', icon: '📘' },
  { name: 'C++',            level: 80, color: '#00599C', icon: '⚙️' },
  { name: 'Swift',          level: 75, color: '#FA7343', icon: '🍎' },
  { name: 'Web Development',level: 85, color: '#4CAF50', icon: '🌐' },
  { name: 'Regex',          level: 80, color: '#FF5722', icon: '🔍' },
  { name: 'Figma',          level: 75, color: '#9C27B0', icon: '🎨' },
]

export default function Skills() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.fieldLines} />
      <div style={styles.container}>

        <button onClick={() => navigate('/')} style={styles.backBtn}>
          ← Back to field
        </button>

        <div style={styles.scoreboardTag}>PLAYER STATS</div>
        <h1 style={styles.heading}>Skills</h1>
        <p style={styles.sub}>Every skill is a shot in the arsenal.</p>

        <div style={styles.grid}>
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={styles.card}
            >
              <div style={styles.cardTop}>
                <span style={styles.icon}>{skill.icon}</span>
                <span style={{ ...styles.skillName, color: skill.color }}>{skill.name}</span>
                <span style={styles.levelNum}>{skill.level}%</span>
              </div>
              <div style={styles.barTrack}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: skill.level + '%' }}
                  transition={{ duration: 0.8, delay: i * 0.08 + 0.2, ease: 'easeOut' }}
                  style={{ ...styles.barFill, background: skill.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div style={styles.navRow}>
          {[
            { label: 'About Me',   path: '/about',      color: '#2196F3' },
            { label: 'Experience', path: '/experience', color: '#FF5722' },
            { label: 'Projects',   path: '/projects',   color: '#9C27B0' },
          ].map(p => (
            <button key={p.path} onClick={() => navigate(p.path)}
              style={{ ...styles.navBtn, borderColor: p.color, color: p.color }}>
              {p.label} →
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh', background: '#0a0f1e',
    padding: '40px 24px', position: 'relative', overflow: 'hidden',
  },
  fieldLines: {
    position: 'absolute', inset: 0,
    backgroundImage: `radial-gradient(ellipse at center, rgba(74,155,62,0.08) 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
  container: { maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 1 },
  backBtn: {
    background: 'none', border: 'none', color: '#FFD700',
    cursor: 'pointer', fontSize: 13, fontWeight: 600,
    marginBottom: 28, padding: 0, letterSpacing: 0.5,
  },
  scoreboardTag: {
    color: '#FFD700', fontSize: 10, fontWeight: 700,
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8,
  },
  heading: { color: 'white', fontSize: 36, fontWeight: 700, margin: '0 0 8px' },
  sub: { color: '#555', fontSize: 14, marginBottom: 40, fontStyle: 'italic' },
  grid: { display: 'flex', flexDirection: 'column', gap: 16 },
  card: {
    background: '#111827',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 14, padding: '18px 24px',
  },
  cardTop: {
    display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12,
  },
  icon: { fontSize: 20 },
  skillName: { fontSize: 15, fontWeight: 700, flex: 1 },
  levelNum: { color: '#555', fontSize: 13, fontWeight: 600 },
  barTrack: {
    height: 6, background: 'rgba(255,255,255,0.07)',
    borderRadius: 3, overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 3 },
  navRow: { display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 40 },
  navBtn: {
    background: 'none', border: '1px solid', borderRadius: 20,
    padding: '8px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
}