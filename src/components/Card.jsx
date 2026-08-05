import { isSpeechSupported, speak } from '../utils/speech.js'

const speechSupported = isSpeechSupported()

export default function Card({
  prompt,
  promptLang,
  phase,
  input,
  onInputChange,
  onSubmit,
  onFlip,
  onNext,
  revealPrompt,
  revealAnswer,
  answerLang,
  isCorrect,
  accentColor,
}) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      if (phase === 'guessing') onSubmit()
      else onNext()
    }
  }

  return (
    <div className="card" style={{ '--card-accent': accentColor }}>
      <div className="card-frame" key={prompt}>
        <span>{prompt}</span>
        {speechSupported && (
          <button
            type="button"
            className="icon-btn"
            aria-label="Hear this word"
            onClick={() => speak(prompt, promptLang)}
          >
            🔊
          </button>
        )}
      </div>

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
            <button className="btn btn-teal" onClick={onSubmit}>
              Submit
            </button>
            <button className="btn btn-sun" onClick={onFlip}>
              Flip
            </button>
          </div>
        </div>
      )}

      {phase === 'revealed' && (
        <div className="card-reveal">
          <p className={isCorrect ? 'result correct' : 'result incorrect'}>
            {isCorrect ? '✓ Correct!' : '✗ Not quite'}
          </p>
          <div className="reveal-pair">
            <div className="reveal-word">
              <span>{revealPrompt}</span>
              {speechSupported && (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Hear this word"
                  onClick={() => speak(revealPrompt, promptLang)}
                >
                  🔊
                </button>
              )}
            </div>
            <div className="reveal-word">
              <span>{revealAnswer}</span>
              {speechSupported && (
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Hear this word"
                  onClick={() => speak(revealAnswer, answerLang)}
                >
                  🔊
                </button>
              )}
            </div>
          </div>
          <button className="btn btn-coral" autoFocus onClick={onNext}>
            Next card →
          </button>
        </div>
      )}
    </div>
  )
}
