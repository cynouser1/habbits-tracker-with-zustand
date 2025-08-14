import React from 'react';
import HabitList from './components/HabitList';
import AddHabitForm from './components/AddHabitForm';
import ReminderSettings from './components/ReminderSettings';
import ProgressTracker from './components/ProgressTracker';
import { useHabitStore } from './store/habitStore';

const App: React.FC = () => {
  const { habits } = useHabitStore();

  return (
    <div className="app">
      <h1>Habit Tracker</h1>
      <AddHabitForm />
      <ReminderSettings />
      <ProgressTracker />
      <HabitList habits={habits} />
    </div>
  );
};

export default App;