import create from 'zustand';

interface Habit {
  id: string;
  name: string;
  frequency: string;
  reminders: string[];
  completed: boolean;
}

interface HabitStore {
  habits: Habit[];
  addHabit: (habit: Habit) => void;
  removeHabit: (id: string) => void;
  updateHabit: (id: string, updatedHabit: Partial<Habit>) => void;
  setReminder: (id: string, reminder: string) => void;
  markAsCompleted: (id: string) => void;
}

const useHabitStore = create<HabitStore>((set) => ({
  habits: [],
  addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
  removeHabit: (id) => set((state) => ({ habits: state.habits.filter(habit => habit.id !== id) })),
  updateHabit: (id, updatedHabit) => set((state) => ({
    habits: state.habits.map(habit => (habit.id === id ? { ...habit, ...updatedHabit } : habit))
  })),
  setReminder: (id, reminder) => set((state) => ({
    habits: state.habits.map(habit => (habit.id === id ? { ...habit, reminders: [...habit.reminders, reminder] } : habit))
  })),
  markAsCompleted: (id) => set((state) => ({
    habits: state.habits.map(habit => (habit.id === id ? { ...habit, completed: true } : habit))
  })),
}));

export default useHabitStore;