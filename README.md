# Quiz Challenge

Jogo de quiz completo em React, TypeScript e Vite — projeto de reserva para o workshop de desenvolvimento web.

## Correr localmente

```bash
npm install
npm run dev
```

Abre o endereço que o Vite mostrar (normalmente http://localhost:5173).

## Modificar perguntas

O **banco de perguntas** está em `src/data/questions.ts` (`questionPool`). Em cada partida, o jogo escolhe **15 perguntas ao acaso** (configurável em `src/config.ts` → `questionsPerRound`). A lógica está em `src/utils/pickQuestions.ts`.

Cada entrada segue esta estrutura:

```typescript
{
  id: 1,
  category: 'Gaming',
  question: 'Texto da pergunta?',
  answers: ['Opção A', 'Opção B', 'Opção C', 'Opção D'],
  correctAnswer: 0, // índice da resposta certa (começa em 0)
  explanation: 'Explicação curta da resposta correta.',
}
```

Para adicionar, remover ou editar perguntas, altera apenas o array `questionPool`. Quanto maior o banco, mais variedade entre partidas.

## Alterar o nome do quiz e textos

Edita `src/config.ts`:

- `title` — nome do jogo (ecrã inicial e título da página via `index.html`)
- `welcomeMessage`, etiquetas dos botões e mensagens motivacionais

## Alterar cores e aspeto

O visual segue a identidade da [Daniela Santos Psicologia](https://danielasantos.work). As cores estão em `src/index.css`:

```css
:root {
  --color-heart: #c94a4a;
  --color-accent: #2d6a4f;
  --color-bg: #fdfbf8;
  --color-brain: #f5e6d0;
  /* ... */
}
```

Textos da clínica e do workshop: `src/config.ts`. Logótipos: pasta `public/` (`logo-icon.png`, `logo-text.png`). Estilos dos ecrãs: `src/App.css`.

## Build de produção

```bash
npm run lint
npm run build
```

O resultado fica na pasta `dist/`. O projeto está configurado com `base: '/workshop/quiz/'` em `vite.config.ts` para funcionar numa sub-rota.

Para pré-visualizar o build localmente:

```bash
npm run preview
```

## Publicar no alojamento

1. Corre `npm run build`.
2. Envia **todo** o conteúdo de `dist/` (incluindo a pasta `assets`) para a pasta do site que corresponde a `/workshop/quiz/` no servidor.
3. Abre `https://dmoleiro.com/workshop/quiz/` (ou o URL final) e confirma que o jogo carrega e que um refresh da página funciona.

Não é necessário servidor Node em produção — basta um alojamento estático.

## Estrutura do projeto

- `src/App.tsx` — orquestra os ecrãs do jogo
- `src/hooks/useQuizGame.ts` — estado e regras do quiz
- `src/components/` — ecrã de boas-vindas, perguntas e resultados
- `src/data/questions.ts` — dados das perguntas
- `src/config.ts` — textos e definições configuráveis