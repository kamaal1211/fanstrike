import React, { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import PredictScreen from './components/PredictScreen'
import NewsScreen from './components/NewsScreen'
import LeaderboardScreen from './components/LeaderboardScreen'
import ProfileScreen from './components/ProfileScreen'

export default function App() {
  const [page, setPage] = useState('predict')
  const [predictions, setPredictions] = useState({})

  function handlePredict(matchId, outcome) {
    setPredictions(prev => ({ ...prev, [matchId]: outcome }))
  }

  function renderPage() {
    switch (page) {
      case 'predict':     return <PredictScreen predictions={predictions} onPredict={handlePredict} />
      case 'news':        return <NewsScreen />
      case 'leaderboard': return <LeaderboardScreen />
      case 'profile':     return <ProfileScreen predictions={predictions} />
      default:            return <PredictScreen predictions={predictions} onPredict={handlePredict} />
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fc' }}>
      <Header />
      <main>{renderPage()}</main>
      <BottomNav active={page} onChange={setPage} />
    </div>
  )
}
