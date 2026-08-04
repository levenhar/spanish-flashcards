const COMBINING_MARKS = new RegExp('[̀-ͯ]', 'g')
const QUESTION_EXCLAMATION = /[¿¡?!]/g

export function normalize(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .replace(QUESTION_EXCLAMATION, '')
    .replace(/\s+/g, ' ')
}

export function isCorrectGuess(guess, answer) {
  return normalize(guess) === normalize(answer)
}
