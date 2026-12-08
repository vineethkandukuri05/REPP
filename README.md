# REPP

A fitness and nutrition web app for people tracking fat loss. It sets daily calorie and protein targets, builds Indian diet plans and workout splits, logs meals from a photo or a sentence, and reviews progress every week, explaining each change it suggests.

**Live app: [vineethkandukuri05.github.io/REPP](https://vineethkandukuri05.github.io/REPP/)**

## Try it without signing up

Open the [login page](https://vineethkandukuri05.github.io/REPP/login) and click **Try the demo**. It opens a shared account with three months of logged meals, workouts and body measurements.

To log in by hand instead:

| Email | Password |
|---|---|
| `demo3m@repp.app` | `Demo@1234` |

The demo account is shared by every visitor and resets each day. Password changes and account deletion are turned off for it.

## Screenshots

![Dashboard with calorie ring, macros and today's workout](client/public/screenshots/dashboard.png)

| Diet planner | Workouts |
|---|---|
| ![Diet planner with a day of meals](client/public/screenshots/diet-planner.png) | ![Today's workout with exercise substitution](client/public/screenshots/workouts.png) |
| **Meal photo scan** | **Adaptive weekly plan** |
| ![Meal photo scan with nutrition estimate](client/public/screenshots/log-meal.png) | ![Adaptive weekly plan with progress insights](client/public/screenshots/adaptive-plan.png) |

## Features

- **Targets and plans:** calorie, protein and water targets from body measurements and goal; daily Indian meal plans within a budget; workout splits for gym, home or bodyweight that avoid exercises loading an injury.
- **Meal logging:** describe a meal ("2 roti, dal and 3 eggs") or photograph it; the AI estimates calories and macros and shows how the meal fits the rest of the day.
- **Ask REPP:** a chat coach that answers using the user's own targets, meals and workouts, streamed as it writes.
- **Weekly review:** recommendations based on weigh-in trends, workouts and a check-in, each with a reason; nothing changes until the user accepts it.
- **Progress:** weekly measurement reminders, charts, PDF reports, and BodyVision body-fat range estimates from progress photos.
- **Accounts:** email and password or Google sign-in, password reset by emailed code, data export (JSON and PDF) and account deletion.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router 7 |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL with Prisma (versioned migrations) |
| AI | Claude Haiku 5.5 via the Anthropic SDK; local Ollama models as an alternative for development |
| Auth | JWT sessions, Google Identity Services, bcrypt, emailed reset codes |
| Hosting | Frontend on GitHub Pages (GitHub Actions); API on Vercel at `repp-beta.vercel.app` with a daily cron that resets the demo account |

## Run it locally

Requires Node.js 22 and PostgreSQL.

```bash
npm install --prefix client
npm install --prefix server
cp .env.example server/.env          # then fill in DATABASE_URL and the other values
npm --prefix server run prisma:deploy
npm --prefix server run prisma:seed
npm run dev                          # app on http://localhost:5173, API on :5000
```

Without `ANTHROPIC_API_KEY`, the AI features use a local [Ollama](https://ollama.com) model instead.

## Project structure

```
client/   React app (pages in src/views, shared UI in src/components)
server/   Express API (routes, controllers, AI prompts, Prisma schema and migrations)
```

REPP gives general fitness and nutrition guidance and is not medical advice.
