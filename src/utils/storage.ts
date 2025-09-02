import { WorkoutData, WorkoutDay, Workout } from '../types/workout';

const STORAGE_KEY = 'workout_tracker_data';

const defaultData: WorkoutData = {
  days: [
    {
      id: 'push',
      name: 'Push',
      workouts: [
        {
          id: 'bench-press',
          name: 'Bench Press',
          defaultSets: 4,
          defaultReps: 8,
          machineSetupNotes: 'Adjust bench to flat position, ensure proper bar path',
          todaySets: [],
          previousSets: [
            { reps: 8, weight: 135, completed: true },
            { reps: 8, weight: 135, completed: true },
            { reps: 6, weight: 145, completed: true },
            { reps: 5, weight: 145, completed: true }
          ],
          completed: false
        },
        {
          id: 'shoulder-press',
          name: 'Shoulder Press',
          defaultSets: 3,
          defaultReps: 10,
          machineSetupNotes: 'Seat height at shoulder level, back support engaged',
          todaySets: [],
          previousSets: [
            { reps: 10, weight: 75, completed: true },
            { reps: 9, weight: 80, completed: true },
            { reps: 8, weight: 80, completed: true }
          ],
          completed: false
        }
      ]
    },
    {
      id: 'pull',
      name: 'Pull',
      workouts: [
        {
          id: 'lat-pulldown',
          name: 'Lat Pulldown',
          defaultSets: 4,
          defaultReps: 10,
          machineSetupNotes: 'Wide grip, slight lean back, pull to upper chest',
          todaySets: [],
          previousSets: [
            { reps: 10, weight: 120, completed: true },
            { reps: 10, weight: 130, completed: true },
            { reps: 8, weight: 140, completed: true },
            { reps: 7, weight: 140, completed: true }
          ],
          completed: false
        }
      ]
    },
    {
      id: 'legs',
      name: 'Legs',
      workouts: [
        {
          id: 'squats',
          name: 'Squats',
          defaultSets: 4,
          defaultReps: 12,
          machineSetupNotes: 'Bar at shoulder height, feet shoulder-width apart',
          todaySets: [],
          previousSets: [
            { reps: 12, weight: 185, completed: true },
            { reps: 12, weight: 195, completed: true },
            { reps: 10, weight: 205, completed: true },
            { reps: 8, weight: 205, completed: true }
          ],
          completed: false
        }
      ]
    }
  ],
  selectedDayId: null,
  selectedDate: new Date().toISOString().split('T')[0]
};

export const saveWorkoutData = (data: WorkoutData): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const loadWorkoutData = (): WorkoutData => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Check if it's a new day and reset selection if needed
      const today = new Date().toISOString().split('T')[0];
      if (parsed.selectedDate !== today) {
        parsed.selectedDayId = null;
        parsed.selectedDate = today;
        // Reset today's sets for all workouts
        parsed.days.forEach((day: WorkoutDay) => {
          day.workouts.forEach((workout: Workout) => {
            workout.todaySets = [];
            workout.completed = false;
          });
        });
      }
      return parsed;
    } catch {
      return defaultData;
    }
  }
  return defaultData;
};