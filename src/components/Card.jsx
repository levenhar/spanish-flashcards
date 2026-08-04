export default function Card({
  prompt,
  phase,
  input,
  onInputChange,
  onSubmit,
  onFlip,
  onNext,
  revealPrompt,
  revealAnswer,
  isCorrect,
}) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      if (phase === 'guessing') onSubmit()
      else onNext()
    }
  }

  return (
    <div className="card">
      <div className="card-frame">[ CARD: {prompt} ]</div>

      {phase === 'guessing' && (
        <div className="card-controls">
          <input
            autoFocus
            type="text"
            value={input}
            placeholder="Type your answer, or 'flip'"
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="card-buttons">
            <button onClick={onSubmit}>Submit</button>
            <button onClick={onFlip}>Flip</button>
          </div>
        </div>
      )}

      {phase === 'revealed' && (
        <div className="card-reveal">
          <p className={isCorrect ? 'result correct' : 'result incorrect'}>
            {isCorrect ? '✓ Correct' : '✗ Incorrect'}
          </p>
          <p>
            <strong>{revealPrompt}</strong> = <strong>{revealAnswer}</strong>
          </p>
          <button autoFocus onClick={onNext}>
            Next card
          </button>
        </div>
      )}
    </div>
  )
}
