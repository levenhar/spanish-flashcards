import { useMemo, useState } from 'react'
import { VOCAB } from '../data/vocab.js'
import { CATEGORY_COLORS, CATEGORY_LABELS, CATEGORY_ORDER } from '../utils/categoryColors.js'
import { isSpeechSupported, speak } from '../utils/speech.js'

const speechSupported = isSpeechSupported()

function groupByCategory(words) {
  const groups = new Map()
  for (const word of words) {
    if (!groups.has(word.category)) groups.set(word.category, [])
    groups.get(word.category).push(word)
  }
  return groups
}

export default function StudyList() {
  const [query, setQuery] = useState('')
  const [openCategory, setOpenCategory] = useState(CATEGORY_ORDER[0])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return VOCAB
    return VOCAB.filter(
      (w) => w.es.toLowerCase().includes(q) || w.en.toLowerCase().includes(q)
    )
  }, [query])

  const grouped = useMemo(() => groupByCategory(filtered), [filtered])
  const searching = query.trim() !== ''

  return (
    <div className="study-list">
      <input
        type="text"
        className="study-search"
        placeholder="🔍 Search words..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.length === 0 && <p className="study-empty">No words match "{query}".</p>}

      {CATEGORY_ORDER.filter((cat) => grouped.has(cat)).map((cat) => {
        const words = grouped.get(cat)
        const isOpen = searching || openCategory === cat
        return (
          <div className="study-category" key={cat}>
            <button
              type="button"
              className="study-category-header"
              style={{ '--cat-color': CATEGORY_COLORS[cat] }}
              aria-expanded={isOpen}
              onClick={() => setOpenCategory(isOpen ? null : cat)}
            >
              <span>
                {CATEGORY_LABELS[cat]}{' '}
                <span className="study-category-count">{words.length}</span>
              </span>
              <span className="study-category-chevron">▾</span>
            </button>
            {isOpen && (
              <div className="study-words">
                {words.map((w) => (
                  <div className="study-word" key={w.es}>
                    <div className="study-word-text">
                      <div className="study-word-es">{w.es}</div>
                      <div className="study-word-en">{w.en}</div>
                    </div>
                    {speechSupported && (
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Hear ${w.es}`}
                        onClick={() => speak(w.es, 'es-ES')}
                      >
                        🔊
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
