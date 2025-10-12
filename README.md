# Purpose 

This React project implements frontend UI features such as login/register, exploring games and place bets on games.

 provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## System

- React 19 with TypeScript
- Vite with HMR
- React Router V7
- Mantine UI
- React Redux for state management
- Custom Hooks to separate business logic from presentation Web Component
- ESLint rules
- Cypress for E2E tests and Component Tests

## Start

- Git Clone project to local machine
  - `git clone https://github.com/lewisliuyuansheng/casino-game-web.git`
- Start Web project
  - Run via command line
    - `npm install`
    - `npm run dev:dev`
  - Result
    - Web is running at localhost port 5173
    - http://localhost:5173
  
## Test

- E2E Tests by Cypress
  - `npm run e2e`
- Component Tests by Cypress
  - `npm run component-test`
- Unit Test by Jest
  - `npm run test`

## UI Screenshot

![Login](./public/login.png)

![Games](./public/games.png)

![Games filter](./public/games-filter.png)

![Place bets](./public/place-bets.png)
