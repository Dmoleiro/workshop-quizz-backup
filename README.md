# workshop-quizz-backup

Cópia de reserva do projeto base em React, TypeScript e Vite para o workshop.

## Correr localmente

```bash
npm install
npm run dev
```

Abre o endereço que o Vite mostrar, normalmente http://localhost:5173.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run preview` — pré-visualizar o build
- `npm run lint` — lint do código

## Publicação

Antes de publicar em `https://dmoleiro.com/workshop/quiz/`, define a base no `vite.config.ts`:

```ts
export default defineConfig({
  plugins: [react()],
  base: '/workshop/quiz/',
})
```

Depois corre `npm run build` e envia o conteúdo de `dist`.
