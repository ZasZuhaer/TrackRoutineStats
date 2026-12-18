<div align="center">

# 📈 TrackRoutineStats

**Plan your gym week. Log every set. Beat last session.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

A workout tracker built for real gym sessions. Set up your routine once, then each day pick the workout, log your sets and see exactly what you lifted last time.

## ✨ Features

- 🔐 **Personal access**: each person unlocks their own data with a personal access sequence
- 🗓️ **Routine**: workout days with exercises, default sets, rep ranges and machine setup notes
- 🏋️ **Track**: pick today's workout, add sets with reps and weight, and see the previous session beside today's
- ✅ Mark exercises and workouts complete
- 📊 **Statistics**: progress tracking and workout history
- 💾 Everything is saved in the browser (localStorage), no account or server needed

## 🚀 Run it

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/ZasZuhaer/TrackRoutineStats.git
cd TrackRoutineStats
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173). Users and their access sequences are set in `src/utils/storage.ts`.

## 🗂️ Project structure

```
src/
  components/   Login, DaySelector, RoutineTab, TrackTab, StatsTab, WorkoutItem
  hooks/        useWorkoutData
  utils/        storage (localStorage)
  types/        workout types
```
