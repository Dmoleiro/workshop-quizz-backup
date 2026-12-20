import type { CSSProperties } from 'react'
import {
  getMotivationalMessage,
  getStarCount,
  quizConfig,
} from '../config'
import { asset } from '../utils/asset'

interface ResultsScreenProps {
  score: number
  totalQuestions: number
  bestStreak: number
  onPlayAgain: () => void
}

export function ResultsScreen({
  score,
  totalQuestions,
  bestStreak,
  onPlayAgain,
}: ResultsScreenProps) {
  const percent = Math.round((score / totalQuestions) * 100)
  const showCelebration =
    percent >= quizConfig.highScoreThresholdPercent
  const stars = getStarCount(percent)

  return (
    <section className="screen results-screen" aria-labelledby="results-title">
      {showCelebration && (
        <div className="celebration" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <span
              key={index}
              className="celebration-piece"
              style={
                {
                  '--i': index,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      <div className="results-card panel panel--hero">
        <img
          src={asset('logo-icon.png')}
          alt=""
          className="results-logo pulse-soft"
          width={72}
          height={65}
        />

        <div className="star-rating" aria-label={`${stars} de 3 estrelas`}>
          {[1, 2, 3].map((star) => (
            <span
              key={star}
              className={`star ${star <= stars ? 'star--on' : ''}`}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>

        <h1 id="results-title">Resultado final</h1>
        <p className="results-score" aria-live="polite">
          <span className="score-big">{score}</span>
          <span className="score-separator">/</span>
          <span>{totalQuestions}</span>
        </p>
        <p className="results-percent">{percent}% de acertos</p>
        <p className="results-message">{getMotivationalMessage(percent)}</p>

        <dl className="results-stats">
          <div>
            <dt>Respostas certas</dt>
            <dd>{score}</dd>
          </div>
          <div>
            <dt>Melhor sequência</dt>
            <dd>{bestStreak}</dd>
          </div>
        </dl>

        <button
          type="button"
          className="btn btn-primary btn-large btn-glow"
          onClick={onPlayAgain}
          autoFocus
        >
          {quizConfig.playAgainButtonLabel}
        </button>
      </div>
    </section>
  )
}