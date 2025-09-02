export interface WorkoutSet {
  reps: number;
  weight: number;
  completed: boolean;
}

export interface Workout {
  id: string;
  name: string;
  defaultSets: number;
  defaultReps: number;
  machineSetupNotes: string;
  todaySets: WorkoutSet[];
  previousSets?: WorkoutSet[];
  completed: boolean;
}

export interface WorkoutDay {
  id: string;
  name: string;
  workouts: Workout[];
}

export interface WorkoutData {
  days: WorkoutDay[];
  selectedDayId: string | null;
  selectedDate: string;
}

export type TabType = 'track' | 'routine' | 'stats';