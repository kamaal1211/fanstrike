import React from 'react'
import { MATCHES, FLAG } from '../data/data'

export default function ProfileScreen({ predictions }) {
  const BASE_PTS = 330
  const BASE_CORRECT = 3
  const BASE_WRONG = 1

  let pts = BASE_PTS
  let correct = BASE_CORRECT
  let wrong = BASE_WRONG

  MATCHES.filter(m => m.done).forEach(m => {
    const p = predictions[m.id]
    if (p && p === m.result) { pts += 100; correct++ }
    else if (p && p !== m.result) { pts -= 50; wrong++ }
  })

  const pending = Object.keys(predictions).filter(id => {
    const m = MATCHES.find(x => x.id == id)
    return m && !m.done
  }).length

  const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0

  return (
    <div className="main-content">
      {/* Profile Card */}
      <div style={{
        background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px',
        padding: '20px', marginBottom: '12px', textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      }}>
        <div style={{
          width: '64px', height: '64px', borderRadius: '50%',
          border: '3px solid #b7e0c8', overflow: 'hidden',
          margin: '0 auto 10px',
        }}>
          <img src={FLAG('in')} alt="India" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#1a202c' }}>Khaja</div>
        <div style={{ fontSize: '12px', color: '#718096', margin: '2px 0 8px' }}>Rank #6 of 8 players</div>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1a7a3c' }}>{pts} pts</div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
          {[
            { val: correct, label: 'Correct', color: '#1a7a3c' },
            { val: wrong, label: 'Wrong', color: '#e63946' },
            { val: pending, label: 'Pending', color: '#c8970a' },
            { val: accuracy + '%', label: 'Accuracy', color: '#1a7a3c' },
          ].map(s => (
            <div key={s.label} style={{
              flex: 1, background: '#f7f9fc', border: '1px solid #e2e8f0',
              borderRadius: '8px', padding: '10px 4px', textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: '9px', color: '#718096', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scoring Rules */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        {[
          { pts: '+100', label: 'Correct prediction', bg: '#e8f5ee', border: '#b7e0c8', color: '#1a7a3c' },
          { pts: '-50',  label: 'Wrong prediction',   bg: '#fff0f0', border: '#fcc',    color: '#e63946' },
          { pts: '+30',  label: 'Daily login bonus',   bg: '#fdf6e3', border: '#f5d78e', color: '#c8970a' },
        ].map(r => (
          <div key={r.pts} style={{
            flex: 1, background: r.bg, border: `1px solid ${r.border}`,
            borderRadius: '10px', padding: '10px 6px', textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: r.color }}>{r.pts}</div>
            <div style={{ fontSize: '9px', color: '#718096', marginTop: '2px' }}>{r.label}</div>
          </div>
        ))}
      </div>

      {/* Prize Banner */}
      <div style={{
        background: 'linear-gradient(135deg,#fdf6e3,#fff9ec)',
        border: '1px solid #f5d78e', borderRadius: '12px',
        padding: '14px 16px', marginBottom: '12px',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <span style={{ fontSize: '2rem' }}>⚽</span>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#c8970a' }}>Win 1 Official Football</div>
          <div style={{ fontSize: '11px', color: '#718096', marginTop: '3px', lineHeight: 1.5 }}>
            Highest points at tournament end wins · No age limit · No money · No betting
          </div>
        </div>
      </div>

      {/* Play Store Banner */}
      <div style={{
        background: 'linear-gradient(135deg,#e8f0fe,#f0f4ff)',
        border: '1px solid #bfd4fb', borderRadius: '12px',
        padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px',
      }}>
        <span style={{ fontSize: '1.8rem' }}>📲</span>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>Android App — June 11 Launch</div>
          <div style={{ fontSize: '10px', color: '#718096' }}>Download free on Google Play</div>
        </div>
        <button onClick={() => alert('You\'ll be notified when live on Google Play!')} style={{
          marginLeft: 'auto', background: '#4285f4', color: '#fff', border: 'none',
          borderRadius: '8px', padding: '8px 14px', fontSize: '11px', fontWeight: 700,
          cursor: 'pointer', whiteSpace: 'nowrap',
        }}>Notify Me</button>
      </div>
    </div>
  )
}
