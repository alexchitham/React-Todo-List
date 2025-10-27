import { useState } from "react";
import type { Todo } from "../../types";
import TodoContext from "./TodoContextCore";

// Defining the context that will save the state of the Todo list and provide the methods on it
export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
    const [todos, setTodos] = useState<Todo[]>([])

    const addTodo = (text: string) => {
        const taskText = text.trim()
        if (!taskText) return
        const newTodos = todos.slice()
        newTodos.push({ task: taskText, done: false })
        setTodos(newTodos)
    }

    const toggleCheckbox = (index: number) => {
        const newTodos = todos.slice()
        newTodos[index].done = !newTodos[index].done
        setTodos(newTodos)
    }

    const removeItem = (index: number) => {
        const newTodos = todos.slice()
        newTodos.splice(index, 1)
        setTodos(newTodos)
    }

    return (
        <TodoContext.Provider value={{ todos, addTodo, toggleCheckbox, removeItem }}>
            {children}
        </TodoContext.Provider>
    )

}



