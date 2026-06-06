import React from 'react'
import { FLAG } from '../data/data'

const styles = {
  header: {
    background: '#1a7a3c',
    padding: '10px 16px',
    borderBottom: '2.5px solid #f5c518',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  logo: {
    fontSize: '1.3rem',
    fontWeight: 800,
    color: '#f5c518',
    letterSpacing: '0.5px',
  },
  sub: {
    fontSize: '10px',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginTop: '1px',
  },
  flags: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
  flag: {
    width: '24px',
    height: '16px',
    borderRadius: '2px',
    objectFit: 'cover',
    border: '1px solid rgba(255,255,255,0.2)',
  },
}

export default function Header() {
  return (
    <header style={styles.header}>
      <div>
        <div style={styles.logo}>⚽ Fanstrike</div>
        <div style={styles.sub}>FIFA World Cup 2026</div>
      </div>
      <div style={styles.flags}>
        <img src={FLAG('us')} alt="USA" style={styles.flag} />
        <img src={FLAG('mx')} alt="Mexico" style={styles.flag} />
        <img src={FLAG('ca')} alt="Canada" style={styles.flag} />
      </div>
    </header>
  )
}
