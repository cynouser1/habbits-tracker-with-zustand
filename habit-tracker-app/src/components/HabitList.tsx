import React from 'react';

interface Habit {
  id: string;
  name: string;
  frequency: string;
}

interface HabitListProps {
  habits: Habit[];
}

const HabitList: React.FC<HabitListProps> = ({ habits }) => {
  return (
    <div>
      <h2>Your Habits</h2>
      <ul>
        {habits.map(habit => (
          <li key={habit.id}>
            {habit.name} - {habit.frequency}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HabitList;