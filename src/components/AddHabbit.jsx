import React, { useState } from 'react'
import useStore from '../store/store';

const AddHabbit = () => {

    const [habitName, setHabitName] = useState('');
    const [habitFrequency, setHabitFrequency] = useState('daily');

    const addHabit = useStore((state) => state.addHabit);
    const habits = useStore((state) => state.habits);

    const handlechange = (e) => {
        const { name, value } = e.target;
        if (name === 'habitName') {
            setHabitName(value);
        } else if (name === 'habitFrequency') {
            setHabitFrequency(value);
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle the form submission, e.g., send data to an API or update state
        console.log("Habit added:", { habitName, habitFrequency });
        addHabit({ habitName, habitFrequency });
    }

    console.log("habits", habits);

    return (
        <div className=' p-4 rounded-lg  '>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="">
                    <label htmlFor="habitName" className='flex mb-1 text-left'> Habit Name </label>
                    <input type="text" id="habitName" onChange={handlechange} name="habitName" placeholder="Enter habit name" className="border p-2 rounded w-full" />
                </div>
                <div className="mt-4">
                    <label htmlFor="habitFrequency" className='flex mb-1 text-left'> Frequency </label>
                    {/* in select we have to give options */}
                    <select id="habitFrequency" onChange={handlechange} name="habitFrequency" className="border p-2 rounded w-full">
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                    </select>
                </div>
                <div className="mt-4">
                    <button type="submit" className="bg-blue-800 text-white p-2 rounded w-full">Add Habit</button>
                </div>
            </form>
        </div>
    )
}

export default AddHabbit