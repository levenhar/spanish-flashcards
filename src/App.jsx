import { useState } from 'react'
import ModeSelect from './components/ModeSelect.jsx'
import Game from './components/Game.jsx'
import StudyList from './components/StudyList.jsx'

export default function App() {
  const [tab, setTab] = useState('play')
  const [mode, setMode] = useState(null)

  function handleTabChange(next) {
    setTab(next)
    if (next === 'play') setMode(null)
  }

  return (
    <div className="app">
      <div className="brand">
        <h1>¡Vamos! 🌵</h1>
        <p className="tagline">Spanish flashcard game</p>
      </div>

      <div className="tabs" role="tablist">
        <button
          role="tab"
          aria-selected={tab === 'play'}
          className={`tab-button ${tab === 'play' ? 'active' : ''}`}
          onClick={() => handleTabChange('play')}
        >
          🎮 Play
        </button>
        <button
          role="tab"
          aria-selected={tab === 'study'}
          className={`tab-button ${tab === 'study' ? 'active' : ''}`}
          onClick={() => handleTabChange('study')}
        >
          📖 Study words
        </button>
      </div>

      {tab === 'study' && <StudyList />}

      {tab === 'play' &&
        (mode ? (
          <Game mode={mode} onRestart={() => setMode(null)} />
        ) : (
          <ModeSelect onSelect={setMode} />
        ))}
    </div>
  )
}
