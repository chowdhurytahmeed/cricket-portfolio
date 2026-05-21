import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function About() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.fieldLines} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.card}
      >
        {/* Back button */}
        <button onClick={() => navigate('/')} style={styles.backBtn}>
          ← Back to field
        </button>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>TC</div>
          <div>
            <div style={styles.scoreboardTag}>BATTER #1</div>
            <h1 style={styles.name}>Tahmeed Chowdhury</h1>
            <p style={styles.tagline}>Software Engineer · Apple Specialist · NYU Alumnus</p>
          </div>
        </div>

        <div style={styles.divider} />

        {/* Bio */}
        <div style={styles.section}>
          <div style={styles.sectionLabel}>🏏 About Me</div>
          <p style={styles.bio}>
            I'm a Software Engineer at Ford Motor Company and an Apple Specialist at Apple Queens Center.
            I studied Computer Engineering at NYU for my bachelor's degree, graduating in 2023,
            and went on to complete my master's in Cybersecurity there in 2025.
            I love building clean, thoughtful software — and apparently cricket-themed portfolios.
          </p>
        </div>

        <div style={styles.divider} />

        {/* Quick stats like a cricket scorecard */}
        <div style={styles.section}>
          <div style={styles.sectionLabel}>📊 Scorecard</div>
          <div style={styles.statsGrid}>
            <div style={styles.statBox}>
              <div style={styles.statValue}>2</div>
              <div style={styles.statLabel}>Roles</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statValue}>2</div>
              <div style={styles.statLabel}>Degrees</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statValue}>NYU</div>
              <div style={styles.statLabel}>Alma Mater</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statValue}>7+</div>
              <div style={styles.statLabel}>Skills</div>
            </div>
          </div>
        </div>

        {/* Nav to other pages */}
        <div style={styles.divider} />
        <div style={styles.navRow}>
          {[
            { label: 'Projects',   path: '/projects',   color: '#9C27B0' },
            { label: 'Experience', path: '/experience', color: '#FF5722' },
            { label: 'Skills',     path: '/skills',     color: '#4CAF50' },
          ].map(p => (
            <button
              key={p.path}
              onClick={() => navigate(p.path)}
              style={{ ...styles.navBtn, borderColor: p.color, color: p.color }}
            >
              {p.label} →
            </button>
          ))}
        </div>

      </motion.div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0a0f1e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  fieldLines: {
    position: 'absolute', inset: 0,
    backgroundImage: `radial-gradient(ellipse at center, rgba(74,155,62,0.08) 0%, transparent 70%)`,
    pointerEvents: 'none',
  },
  card: {
    background: '#111827',
    borderRadius: 20,
    padding: '40px 48px',
    maxWidth: 680,
    width: '100%',
    border: '1px solid rgba(255,215,0,0.15)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
    position: 'relative',
    zIndex: 1,
  },
  backBtn: {
    background: 'none', border: 'none',
    color: '#FFD700', cursor: 'pointer',
    fontSize: 13, fontWeight: 600,
    marginBottom: 28, padding: 0,
    letterSpacing: 0.5,
  },
  header: {
    display: 'flex', alignItems: 'center', gap: 24, marginBottom: 28,
  },
  avatar: {
    width: 72, height: 72, borderRadius: '50%',
    background: 'linear-gradient(135deg, #FFD700, #FF5722)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 26, fontWeight: 700, color: '#111', flexShrink: 0,
  },
  scoreboardTag: {
    color: '#FFD700', fontSize: 10, fontWeight: 700,
    letterSpacing: 3, marginBottom: 4, textTransform: 'uppercase',
  },
  name: {
    color: 'white', fontSize: 28, fontWeight: 700, margin: '0 0 4px',
  },
  tagline: {
    color: '#888', fontSize: 14, margin: 0,
  },
  divider: {
    height: 1, background: 'rgba(255,255,255,0.07)', margin: '24px 0',
  },
  section: { marginBottom: 4 },
  sectionLabel: {
    color: '#FFD700', fontSize: 12, fontWeight: 700,
    letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12,
  },
  bio: {
    color: '#ccc', fontSize: 15, lineHeight: 1.8, margin: 0,
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
  },
  statBox: {
    background: 'rgba(255,215,0,0.06)',
    border: '1px solid rgba(255,215,0,0.15)',
    borderRadius: 12, padding: '16px 8px', textAlign: 'center',
  },
  statValue: {
    color: '#FFD700', fontSize: 22, fontWeight: 700, marginBottom: 4,
  },
  statLabel: {
    color: '#666', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1,
  },
  navRow: {
    display: 'flex', gap: 12, flexWrap: 'wrap',
  },
  navBtn: {
    background: 'none', border: '1px solid',
    borderRadius: 20, padding: '8px 20px',
    fontSize: 13, fontWeight: 600, cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
}