import React, { useState } from 'react';
import { useHabitStore } from '../store/habitStore';

const AddHabitForm: React.FC = () => {
    const [habitName, setHabitName] = useState('');
    const [frequency, setFrequency] = useState('');
    const addHabit = useHabitStore((state) => state.addHabit);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (habitName && frequency) {
            addHabit({ name: habitName, frequency });
            setHabitName('');
            setFrequency('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="habitName">Habit Name:</label>
                <input
                    type="text"
                    id="habitName"
                    value={habitName}
                    onChange={(e) => setHabitName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="frequency">Frequency:</label>
                <input
                    type="text"
                    id="frequency"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Add Habit</button>
        </form>
    );
};

export default AddHabitForm;