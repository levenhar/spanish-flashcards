export default function ScoreBar({ score, onReset }) {
  const pct = score.total === 0 ? 0 : Math.round((score.correct / score.total) * 100)

  return (
    <div className="score-bar">
      <div className="score-bar-top">
        <strong>
          🏆 {score.correct}/{score.total} correct
        </strong>
        <button className="link-button" onClick={onReset}>
          Reset
        </button>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
