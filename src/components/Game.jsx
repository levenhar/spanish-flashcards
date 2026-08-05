import { useEffect, useState } from 'react'
import { VOCAB } from '../data/vocab.js'
import { isCorrectGuess, normalize } from '../utils/normalize.js'
import { CATEGORY_COLORS } from '../utils/categoryColors.js'
import Card from './Card.jsx'
import ScoreBar from './ScoreBar.jsx'

const SCORE_KEY = 'flashcard-score'

function loadScore() {
  try {
    const raw = localStorage.getItem(SCORE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // localStorage unavailable (e.g. private browsing) — fall back below
  }
  return { correct: 0, total: 0 }
}

function saveScore(score) {
  try {
    localStorage.setItem(SCORE_KEY, JSON.stringify(score))
  } catch {
    // ignore — in-memory score still works for this session
  }
}

function drawCard(mode) {
  const item = VOCAB[Math.floor(Math.random() * VOCAB.length)]
  const direction =
    mode === 'C' ? (Math.random() < 0.5 ? 'es2en' : 'en2es') : mode === 'A' ? 'es2en' : 'en2es'
  return { item, direction }
}

export default function Game({ mode, onRestart }) {
  const [{ item, direction }, setCurrent] = useState(() => drawCard(mode))
  const [phase, setPhase] = useState('guessing')
  const [input, setInput] = useState('')
  const [score, setScore] = useState(loadScore)
  const [isCorrect, setIsCorrect] = useState(false)

  useEffect(() => {
    saveScore(score)
  }, [score])

  const prompt = direction === 'es2en' ? item.es : item.en
  const answer = direction === 'es2en' ? item.en : item.es
  const promptLang = direction === 'es2en' ? 'es-ES' : 'en-US'
  const answerLang = direction === 'es2en' ? 'en-US' : 'es-ES'
  const accentColor = CATEGORY_COLORS[item.category]

  function handleSubmit() {
    if (phase !== 'guessing') return
    if (normalize(input) === 'flip') {
      handleFlip()
      return
    }
    if (input.trim() === '') return

    const correct = isCorrectGuess(input, answer)
    setIsCorrect(correct)
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    setPhase('revealed')
  }

  function handleFlip() {
    if (phase !== 'guessing') return
    setIsCorrect(false)
    setScore((s) => ({ correct: s.correct, total: s.total + 1 }))
    setPhase('revealed')
  }

  function handleNext() {
    setCurrent(drawCard(mode))
    setInput('')
    setPhase('guessing')
  }

  function handleReset() {
    const cleared = { correct: 0, total: 0 }
    setScore(cleared)
    saveScore(cleared)
  }

  const modeLabel = { A: 'Spanish → English', B: 'English → Spanish', C: 'Mixed' }[mode]

  return (
    <div className="game">
      <div className="game-header">
        <span className="mode-label">Mode: {modeLabel}</span>
        <button className="link-button" onClick={onRestart}>
          Change mode
        </button>
      </div>
      <ScoreBar score={score} onReset={handleReset} />
      <Card
        prompt={prompt}
        promptLang={promptLang}
        phase={phase}
        input={input}
        onInputChange={setInput}
        onSubmit={handleSubmit}
        onFlip={handleFlip}
        onNext={handleNext}
        revealPrompt={prompt}
        revealAnswer={answer}
        answerLang={answerLang}
        isCorrect={isCorrect}
        accentColor={accentColor}
      />
    </div>
  )
}
