import './App.css'
import { ClinicHeader } from './components/ClinicHeader'
import { GameDecor } from './components/GameDecor'
import { QuestionScreen } from './components/QuestionScreen'
import { ResultsScreen } from './components/ResultsScreen'
import { WelcomeScreen } from './components/WelcomeScreen'
import { useQuizGame } from './hooks/useQuizGame'

function App() {
  const {
    screen,
    questionIndex,
    score,
    selectedAnswer,
    hasAnswered,
    streak,
    bestStreak,
    totalQuestions,
    poolSize,
    questionsPerRound,
    currentQuestion,
    startGame,
    selectAnswer,
    goToNextQuestion,
    restartGame,
  } = useQuizGame()

  return (
    <div className="app">
      <GameDecor />
      <ClinicHeader />
      <main className="app-main">
        <div key={screen} className="screen-stage">
          {screen === 'welcome' && (
            <WelcomeScreen
              questionsPerRound={questionsPerRound}
              poolSize={poolSize}
              onStart={startGame}
            />
          )}

          {screen === 'question' && currentQuestion && (
            <QuestionScreen
              question={currentQuestion}
              questionNumber={questionIndex + 1}
              totalQuestions={totalQuestions}
              score={score}
              streak={streak}
              selectedAnswer={selectedAnswer}
              hasAnswered={hasAnswered}
              onSelectAnswer={selectAnswer}
              onNext={goToNextQuestion}
            />
          )}

          {screen === 'results' && (
            <ResultsScreen
              score={score}
              totalQuestions={totalQuestions}
              bestStreak={bestStreak}
              onPlayAgain={restartGame}
            />
          )}
        </div>
      </main>
    </div>
  )
}

export default App