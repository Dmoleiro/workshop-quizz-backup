import { useEffect } from 'react'
import { quizConfig } from '../config'
import type { Question } from '../types'

interface QuestionScreenProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  score: number
  streak: number
  selectedAnswer: number | null
  hasAnswered: boolean
  onSelectAnswer: (index: number) => void
  onNext: () => void
}

export function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  score,
  streak,
  selectedAnswer,
  hasAnswered,
  onSelectAnswer,
  onNext,
}: QuestionScreenProps) {
  const progressPercent = (questionNumber / totalQuestions) * 100
  const isCorrect =
    hasAnswered &&
    selectedAnswer !== null &&
    selectedAnswer === question.correctAnswer

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && hasAnswered) {
        event.preventDefault()
        onNext()
        return
      }

      if (hasAnswered) {
        return
      }

      const numericKey = Number.parseInt(event.key, 10)
      if (numericKey >= 1 && numericKey <= 4) {
        event.preventDefault()
        onSelectAnswer(numericKey - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [hasAnswered, onNext, onSelectAnswer])

  return (
    <section
      className="screen question-screen"
      aria-labelledby="question-heading"
    >
      <header className="question-header panel">
        <div className="question-meta">
          <p className="meta-label">
            Pergunta {questionNumber} de {totalQuestions}
          </p>
          <span className="category-pill">{question.category}</span>
        </div>

        <div className="stats-row">
          <p className="score-display" aria-live="polite">
            Pontos: <strong>{score}</strong>
          </p>
          {streak >= 2 && (
            <p className="streak-badge" aria-live="polite">
              Sequência <strong>{streak}</strong> 🔥
            </p>
          )}
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={questionNumber}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`Progresso: pergunta ${questionNumber} de ${totalQuestions}`}
        >
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <div
        className={`question-card panel ${hasAnswered ? 'question-card--answered' : ''} ${isCorrect ? 'question-card--correct' : ''}`}
      >
        {isCorrect && (
          <span className="score-pop" aria-hidden="true">
            +1
          </span>
        )}

        <h2 id="question-heading">{question.question}</h2>

        <ul className="answers-list">
          {question.answers.map((answer, index) => {
            const isSelected = selectedAnswer === index
            const isAnswerCorrect = index === question.correctAnswer
            const showCorrect = hasAnswered && isAnswerCorrect
            const showIncorrect = hasAnswered && isSelected && !isAnswerCorrect

            let stateClass = ''
            if (showCorrect) {
              stateClass = 'answer--correct'
            } else if (showIncorrect) {
              stateClass = 'answer--incorrect'
            } else if (isSelected) {
              stateClass = 'answer--selected'
            }

            return (
              <li key={answer}>
                <button
                  type="button"
                  className={`answer-btn ${stateClass}`}
                  onClick={() => onSelectAnswer(index)}
                  disabled={hasAnswered}
                  aria-pressed={isSelected}
                  aria-describedby={
                    hasAnswered && (showCorrect || showIncorrect)
                      ? 'answer-feedback'
                      : undefined
                  }
                >
                  <span className="answer-index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="answer-text">{answer}</span>
                  {showCorrect && (
                    <span className="answer-mark answer-mark--correct">
                      ✓ Certa
                    </span>
                  )}
                  {showIncorrect && (
                    <span className="answer-mark answer-mark--incorrect">
                      ✗ Errada
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        {hasAnswered && (
          <div
            className={`explanation ${isCorrect ? 'explanation--success' : 'explanation--oops'}`}
            id="answer-feedback"
          >
            <p className="explanation-label">
              {isCorrect ? 'Acertaste!' : 'Ups! Resposta errada.'}
            </p>
            <p>{question.explanation}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onNext}
              autoFocus
            >
              {questionNumber === totalQuestions
                ? 'Ver resultados'
                : quizConfig.nextButtonLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}