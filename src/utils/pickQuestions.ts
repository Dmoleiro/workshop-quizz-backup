import type { Question } from '../types'

/** Embaralha (Fisher–Yates) e devolve até `count` perguntas sem repetição. */
export function pickRandomQuestions(
  pool: readonly Question[],
  count: number,
): Question[] {
  if (count <= 0 || pool.length === 0) {
    return []
  }

  const copy = [...pool]

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]]
  }

  return copy.slice(0, Math.min(count, copy.length))
}