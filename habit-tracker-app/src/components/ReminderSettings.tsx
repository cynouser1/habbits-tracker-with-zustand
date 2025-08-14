import React, { useState } from 'react';
import { useHabitStore } from '../store/habitStore';

const ReminderSettings: React.FC = () => {
    const { setReminder } = useHabitStore();
    const [selectedDays, setSelectedDays] = useState<string[]>([]);
    const [selectedTime, setSelectedTime] = useState<string>('09:00');

    const handleDayToggle = (day: string) => {
        setSelectedDays(prevDays => 
            prevDays.includes(day) ? prevDays.filter(d => d !== day) : [...prevDays, day]
        );
    };

    const handleSaveReminders = () => {
        setReminder(selectedDays, selectedTime);
    };

    return (
        <div>
            <h2>Set Reminder</h2>
            <div>
                <h3>Select Days:</h3>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                    <label key={day}>
                        <input 
                            type="checkbox" 
                            checked={selectedDays.includes(day)} 
                            onChange={() => handleDayToggle(day)} 
                        />
                        {day}
                    </label>
                ))}
            </div>
            <div>
                <h3>Select Time:</h3>
                <input 
                    type="time" 
                    value={selectedTime} 
                    onChange={(e) => setSelectedTime(e.target.value)} 
                />
            </div>
            <button onClick={handleSaveReminders}>Save Reminders</button>
        </div>
    );
};

export default ReminderSettings;