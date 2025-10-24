import { useState } from "react";
import type { Todo } from "../types";

function TodoListItem(props: { todo: Todo, onToggle: () => void, onRemove: () => void }) {
    return (
        <div>
            {props.todo.task}
            <input
                type="checkbox"
                checked={props.todo.done}
                onChange={props.onToggle}
            />
            {' '}{props.todo.done && <button onClick={props.onRemove}>Remove</button>}
        </div>
    )
}

export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([])
    const [newTodo, setNewTodo] = useState("")

    function toggleCheckbox(index: number) {

        const newTodos = todos.slice()
        newTodos[index].done = !newTodos[index].done
        setTodos(newTodos)
    }

    function removeItem(index: number) {
        const newTodos = todos.slice()
        newTodos.splice(index, 1)
        setTodos(newTodos)
    }

    function addItem(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const newTodos = todos.slice()
        newTodos.push({ task: newTodo, done: false })
        setTodos(newTodos)
    }

    const listItems = todos.map((item, index) => <li key={index}><TodoListItem
        todo={item} onToggle={() => toggleCheckbox(index)} onRemove={() => removeItem(index)}>
    </TodoListItem></li>)

    return (
        <div>
            <ul>{listItems}</ul>
            <div>
                <form onSubmit={addItem}>
                    <input value={newTodo} onChange={(e) => { setNewTodo(e.target.value) }}></input>
                    <button type="submit">
                        Add
                    </button>
                </form>

            </div>
        </div>
    )
}