import React from 'react'
import { MATCHES, FLAG } from '../data/data'

const s = {
  card: {
    background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px',
    padding: '14px', marginBottom: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  cardPredicted: { borderColor: '#25a855' },
  cardLocked: { opacity: 0.85 },
  groupBadge: {
    fontSize: '10px', fontWeight: 700, color: '#1a7a3c',
    background: '#e8f5ee', padding: '2px 8px', borderRadius: '4px',
  },
  matchTime: { fontSize: '10px', color: '#718096' },
  ftBadge: { fontSize: '10px', fontWeight: 700, color: '#e63946' },
  teamsGrid: {
    display: 'grid', gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center', gap: '8px', margin: '12px 0',
  },
  team: { textAlign: 'center' },
  flagImg: {
    width: '52px', height: '34px', borderRadius: '5px',
    objectFit: 'cover', border: '1px solid #e2e8f0',
    margin: '0 auto 6px',
  },
  teamName: { fontSize: '12px', fontWeight: 600, color: '#1a202c' },
  vs: { fontSize: '14px', fontWeight: 800, color: '#718096', textAlign: 'center' },
  btnsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' },
  btn: {
    padding: '8px 4px', borderRadius: '8px', border: '1px solid #e2e8f0',
    background: '#f7f9fc', color: '#718096', fontSize: '11px', fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
    cursor: 'pointer', transition: 'all 0.15s',
  },
  btnSelected: { background: '#1a7a3c', borderColor: '#1a7a3c', color: '#fff' },
  btnCorrect: { background: '#e8f5ee', borderColor: '#25a855', color: '#1a7a3c' },
  btnWrong: { background: '#fff0f0', borderColor: '#e63946', color: '#e63946' },
  btnFlag: { width: '18px', height: '12px', borderRadius: '2px', objectFit: 'cover' },
  lockedMsg: { textAlign: 'center', marginTop: '6px', fontSize: '11px', color: '#25a855', fontWeight: 600 },
  sectionTitle: {
    fontSize: '11px', fontWeight: 700, color: '#1a7a3c',
    textTransform: 'uppercase', letterSpacing: '0.5px',
    margin: '16px 0 8px', display: 'flex', alignItems: 'center', gap: '6px',
  },
  rulesRow: { display: 'flex', gap: '8px', marginBottom: '12px' },
  ruleCard: { flex: 1, borderRadius: '10px', padding: '8px 6px', textAlign: 'center' },
  rulePts: { fontSize: '1.2rem', fontWeight: 800, display: 'block', marginBottom: '2px' },
  ruleDesc: { fontSize: '10px', color: '#718096' },
  dailyBanner: {
    background: '#fdf6e3', border: '1px solid #f5d78e', borderRadius: '8px',
    padding: '8px 12px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '12px', color: '#8a6a00',
  },
  dot: {
    width: '8px', height: '8px', borderRadius: '50%', background: '#c8970a', flexShrink: 0,
    animation: 'pulse 1.5s infinite',
  },
  psBanner: {
    background: 'linear-gradient(135deg,#e8f0fe,#f0f4ff)', border: '1px solid #bfd4fb',
    borderRadius: '12px', padding: '12px 14px', marginBottom: '12px',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  psBtn: {
    marginLeft: 'auto', background: '#4285f4', color: '#fff', border: 'none',
    borderRadius: '8px', padding: '8px 14px', fontSize: '11px', fontWeight: 700,
    whiteSpace: 'nowrap', cursor: 'pointer',
  },
}

export default function PredictScreen({ predictions, onPredict }) {
  const upcoming = MATCHES.filter(m => !m.done)
  const completed = MATCHES.filter(m => m.done)
  const hasPredictions = Object.keys(predictions).length > 0

  function getBtnStyle(match, outcome) {
    const p = predictions[match.id]
    const isSelected = p === outcome
    if (isSelected) {
      if (match.done && match.result === outcome) return { ...s.btn, ...s.btnCorrect }
      if (match.done && match.result !== outcome) return { ...s.btn, ...s.btnWrong }
      return { ...s.btn, ...s.btnSelected }
    }
    if (match.done && match.result === outcome) return { ...s.btn, ...s.btnCorrect }
    return s.btn
  }

  function renderMatch(match) {
    const p = predictions[match.id]
    return (
      <div key={match.id} style={{
        ...s.card,
        ...(p ? s.cardPredicted : {}),
        ...(match.done ? s.cardLocked : {}),
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={s.groupBadge}>{match.group}</span>
          {match.done
            ? <span style={s.ftBadge}>● Full Time</span>
            : <span style={s.matchTime}>⏱ {match.date}</span>
          }
        </div>

        <div style={s.teamsGrid}>
          <div style={s.team}>
            <img src={FLAG(match.homeIso)} alt={match.homeName} style={s.flagImg} />
            <div style={s.teamName}>{match.homeName}</div>
          </div>
          <div style={s.vs}>VS</div>
          <div style={s.team}>
            <img src={FLAG(match.awayIso)} alt={match.awayName} style={s.flagImg} />
            <div style={s.teamName}>{match.awayName}</div>
          </div>
        </div>

        <div style={s.btnsGrid}>
          {[
            { key: 'home', iso: match.homeIso, label: match.homeCode },
            { key: 'draw', iso: null, label: 'Draw' },
            { key: 'away', iso: match.awayIso, label: match.awayCode },
          ].map(opt => (
            <button
              key={opt.key}
              style={getBtnStyle(match, opt.key)}
              onClick={() => !match.done && onPredict(match.id, opt.key)}
            >
              {opt.iso && <img src={FLAG(opt.iso)} alt="" style={s.btnFlag} />}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        {p && !match.done && (
          <div style={s.lockedMsg}>✓ Prediction locked in</div>
        )}
      </div>
    )
  }

  return (
    <div className="main-content">
      <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}`}</style>

      <div style={s.psBanner}>
        <span style={{ fontSize: '1.8rem' }}>📱</span>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>Download on Google Play</div>
          <div style={{ fontSize: '10px', color: '#718096' }}>Free · Push alerts · Offline mode</div>
        </div>
        <button style={s.psBtn} onClick={() => alert('Launching June 11, 2026 on Google Play!')}>
          Get It Free
        </button>
      </div>

      <div style={s.rulesRow}>
        <div style={{ ...s.ruleCard, background: '#e8f5ee', border: '1px solid #b7e0c8' }}>
          <span style={{ ...s.rulePts, color: '#1a7a3c' }}>+100</span>
          <div style={s.ruleDesc}>Correct pick</div>
        </div>
        <div style={{ ...s.ruleCard, background: '#fff0f0', border: '1px solid #fcc' }}>
          <span style={{ ...s.rulePts, color: '#e63946' }}>-50</span>
          <div style={s.ruleDesc}>Wrong pick</div>
        </div>
        <div style={{ ...s.ruleCard, background: '#fdf6e3', border: '1px solid #f5d78e' }}>
          <span style={{ ...s.rulePts, color: '#c8970a' }}>+30</span>
          <div style={s.ruleDesc}>Daily login</div>
        </div>
      </div>

      {!hasPredictions && (
        <div style={s.dailyBanner}>
          <div style={s.dot} />
          <span>Make your first prediction to claim <strong>+30 pts</strong> daily bonus!</span>
        </div>
      )}

      <div style={s.sectionTitle}>🔴 Upcoming Matches</div>
      {upcoming.map(renderMatch)}

      <div style={s.sectionTitle}>✅ Completed</div>
      {completed.map(renderMatch)}
    </div>
  )
}
