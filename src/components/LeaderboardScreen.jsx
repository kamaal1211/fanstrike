import React from 'react'
import { LEADERBOARD, FLAG } from '../data/data'

export default function LeaderboardScreen() {
  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="main-content">
      {/* Prize Banner */}
      <div style={{
        background: 'linear-gradient(135deg,#fdf6e3,#fff9ec)',
        border: '1px solid #f5d78e', borderRadius: '12px',
        padding: '14px 16px', marginBottom: '16px',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <span style={{ fontSize: '2.2rem' }}>⚽</span>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#c8970a' }}>
            🏆 Grand Prize: 1 Official Football
          </div>
          <div style={{ fontSize: '11px', color: '#718096', marginTop: '3px', lineHeight: 1.5 }}>
            Top scorer at end of tournament wins a real football ball.
            Open to all · No age limit · No money · No betting
          </div>
        </div>
      </div>

      <div style={{
        fontSize: '11px', fontWeight: 700, color: '#1a7a3c',
        textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px',
      }}>
        🏅 Leaderboard · {LEADERBOARD.length} players
      </div>

      {LEADERBOARD.map((player, i) => (
        <div key={player.name} style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: player.isMe ? '#f0faf4' : '#fff',
          border: `1px solid ${player.isMe ? '#25a855' : '#e2e8f0'}`,
          borderRadius: '10px', padding: '10px 12px',
          marginBottom: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            fontSize: '1.2rem', minWidth: '28px', textAlign: 'center',
            color: i === 0 ? '#c8970a' : i === 1 ? '#888' : i === 2 ? '#a0522d' : '#718096',
            fontWeight: 800,
          }}>
            {i < 3 ? medals[i] : i + 1}
          </div>

          <img
            src={FLAG(player.iso)}
            alt={player.iso}
            style={{ width: '28px', height: '19px', borderRadius: '3px', objectFit: 'cover', border: '1px solid #e2e8f0', flexShrink: 0 }}
          />

          <div style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: player.isMe ? '#e8f5ee' : '#f0f0f0',
            border: `2px solid ${player.isMe ? '#25a855' : '#e2e8f0'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: 700, color: '#1a7a3c', flexShrink: 0,
          }}>
            {player.initials}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 500, color: '#1a202c' }}>
              {player.name}
              {player.isMe && (
                <span style={{
                  background: '#e8f5ee', color: '#1a7a3c', fontSize: '9px',
                  fontWeight: 700, padding: '1px 6px', borderRadius: '4px',
                  marginLeft: '6px', border: '1px solid #b7e0c8',
                }}>YOU</span>
              )}
            </div>
            <div style={{ fontSize: '10px', color: '#718096', marginTop: '1px' }}>
              {player.correct}✓ · {player.wrong}✗
            </div>
          </div>

          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a7a3c' }}>
            {player.pts}
            <span style={{ fontSize: '10px', fontWeight: 400, color: '#718096' }}> pts</span>
          </div>
        </div>
      ))}

      <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '11px', color: '#718096' }}>
        Updated in real-time · Prize awarded at tournament end · July 2026
      </div>
    </div>
  )
}
