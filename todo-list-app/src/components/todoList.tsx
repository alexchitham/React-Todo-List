import { useState } from "react";
import { useTodos } from "./context/useTodos";
import TodoListItem from "./TodoListItem";

export default function TodoList() {
    const { todos, addTodo, toggleCheckbox, removeItem } = useTodos()
    const [newTodo, setNewTodo] = useState("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!newTodo.trim()) return
        addTodo(newTodo.trim())
    }

    const listItems = todos.map((item, index) => <li key={index}><TodoListItem
        todo={item} onToggle={() => toggleCheckbox(index)} onRemove={() => removeItem(index)}>
    </TodoListItem></li>)

    return (
        <div>
            <ul>{listItems}</ul>
            <div>
                <form onSubmit={handleSubmit}>
                    <input value={newTodo} onChange={(e) => { setNewTodo(e.target.value) }}></input>
                    <button type="submit">
                        Add
                    </button>
                </form>

            </div>
        </div>
    )
}