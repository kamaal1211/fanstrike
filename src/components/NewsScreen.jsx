import React, { useState, useEffect } from 'react'

export default function NewsScreen() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  async function fetchNews() {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
          messages: [{
            role: 'user',
            content: 'Search for the 5 latest FIFA World Cup 2026 news stories from this week. Return ONLY a JSON array, no markdown, no extra text. Format: [{"title":"...","source":"...","snippet":"...","time":"..."}]',
          }],
        }),
      })
      const data = await res.json()
      const tb = data.content && data.content.find(b => b.type === 'text')
      if (tb) {
        const clean = tb.text.replace(/```json|```/g, '').trim()
        const start = clean.indexOf('[')
        const end = clean.lastIndexOf(']')
        if (start >= 0 && end >= 0) {
          setNews(JSON.parse(clean.slice(start, end + 1)))
          setLoading(false)
          return
        }
      }
      throw new Error('parse failed')
    } catch {
      setError(true)
      setLoading(false)
    }
  }

  useEffect(() => { fetchNews() }, [])

  return (
    <div className="main-content">
      <div style={{
        fontSize: '11px', fontWeight: 700, color: '#1a7a3c',
        textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span>📰 World Cup News</span>
        <button onClick={fetchNews} style={{
          background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px',
          padding: '4px 10px', fontSize: '10px', color: '#718096', cursor: 'pointer',
        }}>🔄 Refresh</button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#718096' }}>
          <div style={{
            width: '28px', height: '28px', border: '2px solid #e2e8f0',
            borderTop: '2px solid #1a7a3c', borderRadius: '50%',
            animation: 'spin 0.8s linear infinite', margin: '0 auto 12px',
          }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          Fetching latest World Cup news...
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: '#718096' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📡</div>
          Could not load news. Check your connection.
          <br />
          <button onClick={fetchNews} style={{
            marginTop: '12px', background: '#1a7a3c', color: '#fff',
            border: 'none', borderRadius: '8px', padding: '8px 20px',
            fontSize: '13px', fontWeight: 600, cursor: 'pointer',
          }}>Try Again</button>
        </div>
      )}

      {!loading && !error && news.map((item, i) => (
        <div key={i} style={{
          background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px',
          padding: '14px', marginBottom: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#1a7a3c', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '5px' }}>
            ⚡ {item.source || 'FIFA WC 2026'}
          </div>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#1a202c', lineHeight: 1.4, marginBottom: '6px' }}>
            {item.title}
          </div>
          <div style={{ fontSize: '12px', color: '#718096', lineHeight: 1.5 }}>
            {item.snippet}
          </div>
          <div style={{ fontSize: '10px', color: '#718096', marginTop: '8px' }}>
            🕐 {item.time || 'Today'}
          </div>
        </div>
      ))}
    </div>
  )
}
