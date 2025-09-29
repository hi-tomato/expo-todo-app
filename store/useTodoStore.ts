import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface Todo {
  id: number;
  text: string;
  status: boolean;
}

interface TodoStore {
  todos: Todo[];
  addTodos: (text: string) => void;
  removeTodos: (id: number) => void;
  updateTodos: (id: number, newText: string) => void;
}

const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      addTodos: (text: string) =>
        set((state) => ({
          todos: [...state.todos, { id: Date.now(), text, status: false }],
        })),
      removeTodos: (id: number) =>
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        })),
      updateTodos: (id: number, newText: string) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, text: newText } : t
          ),
        })),
    }),
    {
      name: "todo-storage",
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => ({ todos: state.todos }),
    }
  )
);

export default useTodoStore;
