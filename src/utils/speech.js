export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speak(text, lang = 'es-ES') {
  if (!isSpeechSupported() || !text) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text.replace(/[¿¡]/g, ''))
  utterance.lang = lang
  utterance.rate = 0.9
  utterance.pitch = 1.05
  window.speechSynthesis.speak(utterance)
}
