import { create } from "zustand";
import { devtools } from "zustand/middleware";

const useStore = create(
  devtools((set) => ({
    habits: [],
    addHabit: (name, frequency) =>
      set((state) => [
        ...state.habits,
        {
          id: Date.now(),
          name,
          frequency,
          completedDates: [],
          createdAt: new Date().toISOString(),
        },
      ]),
    removeHabit: (id) =>
      set((state) => ({
        habits: state.habits.filter((habit) => habit.id !== id),
      })),
    updateHabit: (id, updatedFields) =>
      set((state) => ({
        habits: state.habits.map((habit) =>
          habit.id === id ? { ...habit, ...updatedFields } : habit
        ),
      })),
    toggleHabitCompletion: (id, date) =>
      set((state) => ({
        habits: state.habits.map((habit) =>
          habit.id === id
            ? {
                ...habit,
                completedDates: habit.completedDates.includes(date)
                  ? habit.completedDates.filter((d) => d !== date)
                  : [...habit.completedDates, date],
              }
            : habit
        ),
      })),
    getHabitStatistics: (id) =>
      set((state) => {
        const habit = state.habits.find((habit) => habit.id === id);
        if (!habit) return null;
        const totalDays = habit.frequency;
        const completedDays = habit.completedDates.length;
        const completionRate = totalDays
          ? (completedDays / totalDays) * 100
          : 0;
        return {
          totalDays,
          completedDays,
          completionRate: completionRate.toFixed(2),
        };
      }),
    fetchHabits: async () => {
      set({ isLoading: true });
      try {
        // Simulating an API call only if we don't have habits
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const mockHabits = [
          {
            id: "1",
            name: "Read",
            frequency: "daily",
            completedDates: [],
            createdAt: new Date().toISOString(),
          },
          {
            id: "2",
            name: "Exercise",
            frequency: "daily",
            completedDates: [],
            createdAt: new Date().toISOString(),
          },
        ];
        set({ habits: mockHabits, isLoading: false });
      } catch (error) {
        set({ error: "Failed to fetch habits" + error, isLoading: false });
      }
    },
  }))
);

export default useStore;
