export default function ModeSelect({ onSelect }) {
  return (
    <div className="mode-select">
      <h1>Spanish Flashcards</h1>
      <p>Pick a mode to start:</p>
      <div className="mode-buttons">
        <button onClick={() => onSelect('A')}>
          Mode A — Spanish → English
        </button>
        <button onClick={() => onSelect('B')}>
          Mode B — English → Spanish
        </button>
        <button onClick={() => onSelect('C')}>
          Mode C — Mixed
        </button>
      </div>
    </div>
  )
}
