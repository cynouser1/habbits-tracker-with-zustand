export interface Habit {
    id: string;
    name: string;
    frequency: string;
    reminders: Reminder[];
    completed: boolean;
}

export interface Reminder {
    id: string;
    time: string;
    days: string[];
}