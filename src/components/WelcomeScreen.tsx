import { quizConfig } from '../config'
import { asset } from '../utils/asset'

interface WelcomeScreenProps {
  questionsPerRound: number
  poolSize: number
  onStart: () => void
}

export function WelcomeScreen({
  questionsPerRound,
  poolSize,
  onStart,
}: WelcomeScreenProps) {
  const randomPick = poolSize > questionsPerRound

  return (
    <section className="screen welcome-screen" aria-labelledby="welcome-title">
      <div className="welcome-card panel panel--hero">
        <div className="welcome-logo-wrap">
          <img
            src={asset('logo-icon.png')}
            alt=""
            className="welcome-logo-icon pulse-soft"
            width={88}
            height={80}
          />
        </div>
        <p className="display-script">{quizConfig.welcomeEyebrow}</p>
        <h1 id="welcome-title">{quizConfig.title}</h1>
        <p className="welcome-message">{quizConfig.welcomeMessage}</p>

        <ul className="feature-pills" aria-label="Regras do jogo">
          <li>{questionsPerRound} perguntas por jogo</li>
          <li>1 ponto por acerto</li>
          <li>4 opções cada</li>
        </ul>

        <p className="question-count">
          Pronto para o desafio? Cada partida tem{' '}
          <span className="count-highlight">{questionsPerRound}</span> perguntas
          {randomPick && (
            <>
              {' '}
              escolhidas ao acaso entre <strong>{poolSize}</strong> no banco.
            </>
          )}
          {!randomPick && '.'}
        </p>

        <button
          type="button"
          className="btn btn-primary btn-large btn-glow"
          onClick={onStart}
          autoFocus
        >
          {quizConfig.startButtonLabel}
        </button>

        <p className="welcome-footnote">
          Workshop de desenvolvimento web · Azambuja
        </p>
      </div>
    </section>
  )
}