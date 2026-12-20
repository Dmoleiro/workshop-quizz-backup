import { useCallback, useState } from 'react'
import { quizConfig } from '../config'
import { questionPool } from '../data/questions'
import type { GameScreen, Question } from '../types'
import { pickRandomQuestions } from '../utils/pickQuestions'

export function useQuizGame() {
  const [screen, setScreen] = useState<GameScreen>('welcome')
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [hasAnswered, setHasAnswered] = useState(false)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)

  const totalQuestions = activeQuestions.length
  const currentQuestion = activeQuestions[questionIndex]

  const startGame = useCallback(() => {
    const round = pickRandomQuestions(
      questionPool,
      quizConfig.questionsPerRound,
    )

    setActiveQuestions(round)
    setScreen('question')
    setQuestionIndex(0)
    setScore(0)
    setSelectedAnswer(null)
    setHasAnswered(false)
    setStreak(0)
    setBestStreak(0)
  }, [])

  const selectAnswer = useCallback(
    (answerIndex: number) => {
      if (hasAnswered || !currentQuestion) {
        return
      }

      setSelectedAnswer(answerIndex)
      setHasAnswered(true)

      if (answerIndex === currentQuestion.correctAnswer) {
        setScore((previous) => previous + 1)
        setStreak((previous) => {
          const next = previous + 1
          setBestStreak((best) => Math.max(best, next))
          return next
        })
      } else {
        setStreak(0)
      }
    },
    [currentQuestion, hasAnswered],
  )

  const goToNextQuestion = useCallback(() => {
    if (!hasAnswered) {
      return
    }

    const isLastQuestion = questionIndex >= totalQuestions - 1

    if (isLastQuestion) {
      setScreen('results')
      return
    }

    setQuestionIndex((previous) => previous + 1)
    setSelectedAnswer(null)
    setHasAnswered(false)
  }, [hasAnswered, questionIndex, totalQuestions])

  const restartGame = useCallback(() => {
    setScreen('welcome')
    setActiveQuestions([])
    setQuestionIndex(0)
    setScore(0)
    setSelectedAnswer(null)
    setHasAnswered(false)
    setStreak(0)
    setBestStreak(0)
  }, [])

  return {
    screen,
    questionIndex,
    score,
    selectedAnswer,
    hasAnswered,
    streak,
    bestStreak,
    totalQuestions,
    poolSize: questionPool.length,
    questionsPerRound: quizConfig.questionsPerRound,
    currentQuestion,
    startGame,
    selectAnswer,
    goToNextQuestion,
    restartGame,
  }
}