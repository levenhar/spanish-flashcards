import { useState } from 'react'
import ModeSelect from './components/ModeSelect.jsx'
import Game from './components/Game.jsx'

export default function App() {
  const [mode, setMode] = useState(null)

  if (!mode) {
    return (
      <div className="app">
        <ModeSelect onSelect={setMode} />
      </div>
    )
  }

  return (
    <div className="app">
      <Game mode={mode} onRestart={() => setMode(null)} />
    </div>
  )
}
