import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const EXPERIENCES = [
  {
    role: 'Software Engineer',
    company: 'Ford Motor Company',
    period: '2025 – Present',
    color: '#2196F3',
    icon: '🚗',
    points: [
      'Building and maintaining software systems at one of the world\'s largest automotive companies.',
      'Working across the stack to deliver reliable, scalable engineering solutions.',
    ],
  },
  {
    role: 'Specialist',
    company: 'Apple — Queens Center',
    period: '2023 – Present',
    color: '#888',
    icon: '🍎',
    points: [
      'Providing expert product guidance and technical support to customers.',
      'Representing the Apple brand through exceptional service and deep product knowledge.',
    ],
  },
  {
    role: "Master's — Cybersecurity",
    company: 'New York University',
    period: '2023 – 2025',
    color: '#9C27B0',
    icon: '🎓',
    points: [
      'Completed a master\'s degree in Cybersecurity at NYU.',
      'Focused on security systems, network defense, and applied cryptography.',
    ],
  },
  {
    role: "Bachelor's — Computer Engineering",
    company: 'New York University',
    period: '2019 – 2023',
    color: '#9C27B0',
    icon: '🎓',
    points: [
      'Earned a B.S. in Computer Engineering from NYU.',
      'Built a strong foundation in hardware, software, and systems engineering.',
    ],
  },
]

export default function Experience() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.fieldLines} />
      <div style={styles.container}>

        <button onClick={() => navigate('/')} style={styles.backBtn}>
          ← Back to field
        </button>

        <div style={styles.scoreboardTag}>CAREER SCORECARD</div>
        <h1 style={styles.heading}>Experience</h1>
        <p style={styles.sub}>Every great innings is built one delivery at a time.</p>

        <div style={styles.timeline}>
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              style={styles.card}
            >
              <div style={styles.cardLeft}>
                <div style={{ ...styles.iconBadge, background: exp.color + '22', border: `1px solid ${exp.color}44` }}>
                  <span style={{ fontSize: 22 }}>{exp.icon}</span>
                </div>
                <div style={{ ...styles.timelineLine, background: i === EXPERIENCES.length - 1 ? 'transparent' : 'rgba(255,255,255,0.08)' }} />
              </div>
              <div style={styles.cardRight}>
                <div style={styles.cardHeader}>
                  <div>
                    <div style={{ ...styles.role, color: exp.color }}>{exp.role}</div>
                    <div style={styles.company}>{exp.company}</div>
                  </div>
                  <div style={styles.period}>{exp.period}</div>
                </div>
                <ul style={styles.points}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={styles.point}>
                      <span style={{ color: '#FFD700', marginRight: 8 }}>▸</span>{pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={styles.navRow}>
          {[
            { label: 'About Me', path: '/about',   color: '#2196F3' },
            { label: 'Projects', path: '/projects', color: '#9C27B0' },
            { label: 'Skills',   path: '/skills',   color: '#4CAF50' },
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
  container: {
    maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 1,
  },
  backBtn: {
    background: 'none', border: 'none', color: '#FFD700',
    cursor: 'pointer', fontSize: 13, fontWeight: 600,
    marginBottom: 28, padding: 0, letterSpacing: 0.5,
  },
  scoreboardTag: {
    color: '#FFD700', fontSize: 10, fontWeight: 700,
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8,
  },
  heading: {
    color: 'white', fontSize: 36, fontWeight: 700, margin: '0 0 8px',
  },
  sub: {
    color: '#555', fontSize: 14, marginBottom: 40, fontStyle: 'italic',
  },
  timeline: { display: 'flex', flexDirection: 'column', gap: 0 },
  card: {
    display: 'flex', gap: 20, paddingBottom: 32,
  },
  cardLeft: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0,
  },
  iconBadge: {
    width: 48, height: 48, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  timelineLine: {
    width: 2, flex: 1, marginTop: 8, borderRadius: 1,
  },
  cardRight: {
    background: '#111827',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16, padding: '20px 24px', flex: 1,
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 12, flexWrap: 'wrap', gap: 8,
  },
  role: { fontSize: 16, fontWeight: 700, marginBottom: 2 },
  company: { color: '#aaa', fontSize: 14 },
  period: {
    color: '#555', fontSize: 12, fontWeight: 600,
    background: 'rgba(255,255,255,0.05)',
    padding: '4px 10px', borderRadius: 20, whiteSpace: 'nowrap',
  },
  points: { margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 },
  point: { color: '#bbb', fontSize: 14, lineHeight: 1.6, display: 'flex', alignItems: 'flex-start' },
  navRow: { display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 40 },
  navBtn: {
    background: 'none', border: '1px solid', borderRadius: 20,
    padding: '8px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
}