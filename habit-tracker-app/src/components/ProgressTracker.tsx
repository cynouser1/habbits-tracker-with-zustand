import React from 'react';
import { useStore } from '../store/habitStore';

const ProgressTracker: React.FC = () => {
    const { habits, markHabitAsCompleted } = useStore(state => ({
        habits: state.habits,
        markHabitAsCompleted: state.markHabitAsCompleted,
    }));

    const handleCompletion = (habitId: string) => {
        markHabitAsCompleted(habitId);
    };

    return (
        <div>
            <h2>Progress Tracker</h2>
            <ul>
                {habits.map(habit => (
                    <li key={habit.id}>
                        <span>{habit.name}</span>
                        <span>{habit.completed ? '✅' : '❌'}</span>
                        <button onClick={() => handleCompletion(habit.id)}>
                            {habit.completed ? 'Undo' : 'Complete'}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProgressTracker;