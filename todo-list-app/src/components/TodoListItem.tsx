import type { Todo } from "../types";

// Component representing a todo item as it appears in the list
export default function TodoListItem(props: { todo: Todo, onToggle: () => void, onRemove: () => void }) {
    return (
        <div>
            {props.todo.task}
            <input
                type="checkbox"
                checked={props.todo.done}
                onChange={props.onToggle}
            />
            {' '}
            {props.todo.done && <button onClick={props.onRemove}>Remove</button>}
        </div>
    )
}