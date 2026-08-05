const MODES = [
  { id: 'A', emoji: '📖', label: 'Spanish → English', cls: 'btn-coral' },
  { id: 'B', emoji: '✍️', label: 'English → Spanish', cls: 'btn-teal' },
  { id: 'C', emoji: '🔀', label: 'Mixed', cls: 'btn-sky' },
]

export default function ModeSelect({ onSelect }) {
  return (
    <div className="panel mode-select">
      <h2>Pick a game mode</h2>
      <p>How do you want to play?</p>
      <div className="mode-buttons">
        {MODES.map((m) => (
          <button key={m.id} className={`btn ${m.cls}`} onClick={() => onSelect(m.id)}>
            <span className="mode-emoji">{m.emoji}</span>
            {m.label}
          </button>
        ))}
      </div>
    </div>
  )
}
