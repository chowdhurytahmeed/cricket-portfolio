import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const PROJECTS = [
  {
    name: 'Cricket Portfolio',
    desc: 'This very website — a cricket-themed interactive portfolio built with React and Framer Motion.',
    tags: ['React', 'Framer Motion', 'CSS'],
    color: '#4CAF50',
    icon: '🏏',
    link: null,
  },
  {
    name: 'Coming Soon',
    desc: 'More projects coming soon. Check back later!',
    tags: [],
    color: '#555',
    icon: '🚧',
    link: null,
  },
]

export default function Projects() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.fieldLines} />
      <div style={styles.container}>

        <button onClick={() => navigate('/')} style={styles.backBtn}>
          ← Back to field
        </button>

        <div style={styles.scoreboardTag}>THE SCOREBOOK</div>
        <h1 style={styles.heading}>Projects</h1>
        <p style={styles.sub}>Every project is a new innings.</p>

        <div style={styles.grid}>
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ ...styles.card, borderColor: project.color + '33' }}
            >
              <div style={styles.cardHeader}>
                <span style={styles.icon}>{project.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ ...styles.projectName, color: project.color }}>{project.name}</div>
                  <p style={styles.desc}>{project.desc}</p>
                </div>
              </div>
              <div style={styles.tags}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ ...styles.tag, borderColor: project.color + '55', color: project.color }}>
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" style={{ ...styles.link, color: project.color }}>
                  View project →
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <div style={styles.navRow}>
          {[
            { label: 'About Me',   path: '/about',      color: '#2196F3' },
            { label: 'Experience', path: '/experience', color: '#FF5722' },
            { label: 'Skills',     path: '/skills',     color: '#4CAF50' },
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
  grid: { display: 'flex', flexDirection: 'column', gap: 20 },
  card: {
    background: '#111827', border: '1px solid',
    borderRadius: 16, padding: '24px',
  },
  cardHeader: { display: 'flex', gap: 16, marginBottom: 12 },
  icon: { fontSize: 28, flexShrink: 0 },
  projectName: { fontSize: 18, fontWeight: 700, marginBottom: 6 },
  desc: { color: '#aaa', fontSize: 14, lineHeight: 1.6, margin: 0 },
  tags: { display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 },
  tag: {
    border: '1px solid', borderRadius: 20,
    padding: '3px 12px', fontSize: 12, fontWeight: 600,
  },
  link: {
    display: 'inline-block', marginTop: 14,
    fontSize: 13, fontWeight: 600, textDecoration: 'none',
  },
  navRow: { display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 40 },
  navBtn: {
    background: 'none', border: '1px solid', borderRadius: 20,
    padding: '8px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
}