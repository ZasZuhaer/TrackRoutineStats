import React, { useState } from 'react';
import { TabType } from './types/workout';
import { useWorkoutData } from './hooks/useWorkoutData';
import { TrackTab } from './components/TrackTab';
import { RoutineTab } from './components/RoutineTab';
import { StatsTab } from './components/StatsTab';
import { Trophy, Settings, BarChart3 } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('track');
  const workoutData = useWorkoutData();

  const tabs = [
    { id: 'track' as TabType, name: 'Track', icon: Trophy },
    { id: 'routine' as TabType, name: 'Routine', icon: Settings },
    { id: 'stats' as TabType, name: 'Statistics', icon: BarChart3 },
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'track':
        return (
          <TrackTab
            data={workoutData.data}
            onSelectDay={workoutData.selectDay}
            onUpdateWorkoutSets={workoutData.updateWorkoutSets}
            onToggleWorkoutCompleted={workoutData.toggleWorkoutCompleted}
          />
        );
      case 'routine':
        return (
          <RoutineTab
            data={workoutData.data}
            onAddDay={workoutData.addDay}
            onRemoveDay={workoutData.removeDay}
            onAddWorkout={workoutData.addWorkout}
            onRemoveWorkout={workoutData.removeWorkout}
            onUpdateWorkout={workoutData.updateWorkout}
          />
        );
      case 'stats':
        return <StatsTab />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="min-h-screen">
        {renderActiveTab()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-inset-bottom">
        <div className="flex justify-around max-w-md mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-0 ${
                  isActive
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className={`h-6 w-6 ${isActive ? 'text-blue-600' : 'text-gray-600'}`} />
                <span className={`text-xs font-medium ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                  {tab.name}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;