export const quizConfig = {
  title: 'Quiz Challenge',
  clinicName: 'Daniela Santos Psicologia',
  clinicShortName: 'Daniela Santos Psicologia',
  clinicUrl: 'https://danielasantos.work',
  workshopLabel: 'Workshop na clínica',
  welcomeEyebrow: 'Desafio interativo',
  welcomeMessage:
    'Bem-vindo ao workshop na Clínica Daniela Santos! Responde a perguntas sobre gaming, tecnologia, ciência e muito mais — cada resposta certa vale 1 ponto.',
  startButtonLabel: 'Começar a jogar',
  nextButtonLabel: 'Próxima pergunta',
  playAgainButtonLabel: 'Jogar novamente',
  highScoreThresholdPercent: 70,
  /** Perguntas mostradas em cada partida (escolhidas ao acaso do pool). */
  questionsPerRound: 15,
} as const

export function getMotivationalMessage(percent: number): string {
  if (percent === 100) {
    return 'Incrível! Acertaste em tudo — és um campeão do quiz!'
  }
  if (percent >= 80) {
    return 'Excelente resultado! O teu conhecimento está em grande forma.'
  }
  if (percent >= 60) {
    return 'Muito bem! Continua a praticar e vais subir ainda mais.'
  }
  if (percent >= 40) {
    return 'Bom esforço! Cada jogada ajuda-te a aprender coisas novas.'
  }
  return 'Não desistas — experimenta outra vez e diverte-te a aprender!'
}

export function getStarCount(percent: number): number {
  if (percent >= 90) {
    return 3
  }
  if (percent >= 60) {
    return 2
  }
  if (percent >= 30) {
    return 1
  }
  return 0
}