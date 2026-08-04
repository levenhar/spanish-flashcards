export default function ScoreBar({ score, onReset }) {
  return (
    <div className="score-bar">
      <span>
        Score: {score.correct}/{score.total} correct
      </span>
      <button className="link-button" onClick={onReset}>
        Reset score
      </button>
    </div>
  )
}
