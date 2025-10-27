
import { useContext } from "react"
import TodoContext from "./TodoContextCore"

// Function to retrieve the current context
export const useTodos = () => {
    const context = useContext(TodoContext)
    if (!context) throw new Error()
    return context
}