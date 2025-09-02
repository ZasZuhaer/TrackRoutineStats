import React from 'react';
import { WorkoutData } from '../types/workout';
import { DaySelector } from './DaySelector';
import { WorkoutItem } from './WorkoutItem';
import { Trophy } from 'lucide-react';

interface TrackTabProps {
  data: WorkoutData;
  onSelectDay: (dayId: string) => void;
  onUpdateWorkoutSets: (dayId: string, workoutId: string, sets: any[]) => void;
  onToggleWorkoutCompleted: (dayId: string, workoutId: string) => void;
}

export const TrackTab: React.FC<TrackTabProps> = ({
  data,
  onSelectDay,
  onUpdateWorkoutSets,
  onToggleWorkoutCompleted
}) => {
  const selectedDay = data.days.find(day => day.id === data.selectedDayId);

  return (
    <div className="p-4 pb-20">
      <div className="flex items-center space-x-3 mb-6">
        <Trophy className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900">Track Workout</h1>
      </div>

      <DaySelector
        days={data.days}
        selectedDayId={data.selectedDayId}
        onSelectDay={onSelectDay}
      />

      {selectedDay && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedDay.name} Workout
            </h2>
            <div className="text-sm text-gray-500">
              {selectedDay.workouts.filter(w => w.completed).length}/{selectedDay.workouts.length} completed
            </div>
          </div>

          {selectedDay.workouts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No exercises added to this day yet.</p>
              <p className="text-sm text-gray-400 mt-1">
                Go to Routine tab to add exercises.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {selectedDay.workouts.map((workout) => (
                <WorkoutItem
                  key={workout.id}
                  workout={workout}
                  onUpdateSets={(sets) => onUpdateWorkoutSets(selectedDay.id, workout.id, sets)}
                  onToggleCompleted={() => onToggleWorkoutCompleted(selectedDay.id, workout.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};