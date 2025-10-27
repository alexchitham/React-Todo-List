import { createContext } from "react"
import type { Todo } from "../../types"

// Defining the type of the context component passed to components that request it
export type TodoCtx = {
    todos: Todo[],
    addTodo: (text: string) => void
    toggleCheckbox: (index: number) => void
    removeItem: (index: number) => void
}

// Creating the context object using the new Ctx type
const TodoContext = createContext<TodoCtx | undefined>(undefined)

export default TodoContext