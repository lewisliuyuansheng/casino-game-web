# Purpose

This React project implements frontend UI features such as login/register, exploring games and place bets on games.

## System

- React 19 with TypeScript
- Vite with HMR
- Mantine UI
- React Redux for state management
- React Router V7
- Custom Hooks
  - Separate business logic from presentation layer of Component
  - Pagination loading
- Tests
  - Jest for unit tests
  - Cypress for E2E tests and Component Tests
- ESLint rules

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

## Play Game

- Register a new user via Register link
- Login using this new user
- Open Games page

## Sample of UI Screenshot

![Login](./public/login.png)

![Games](./public/games.png)

![Games filter](./public/games-filter.png)

![Place bets](./public/place-bets.png)
