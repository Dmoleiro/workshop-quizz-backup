export interface Question {
  id: number
  category: string
  question: string
  answers: string[]
  correctAnswer: number
  explanation: string
}

export type GameScreen = 'welcome' | 'question' | 'results'