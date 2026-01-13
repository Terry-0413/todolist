import { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  return (
    <div className="todo-item">
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button"
      >
        削除
      </button>
    </div>
  )
}

export default TodoItem
