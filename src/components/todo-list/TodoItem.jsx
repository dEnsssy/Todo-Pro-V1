import { useState } from 'react';

export default function TodoItem({
  todo,
  handleToggleDone,
  handleRemoveTodo,
  handleEditTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  return (
    <li className="flex items-center justify-between border rounded-xl p-2 gap-5">
      <label className="flex justify-between w-full gap-10">
        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="outline-none bg-white p-1 border rounded-xl border-stone-400 w-full"
          />
        ) : (
          <p
            className={
              'w-full max-w-sm font-semibold p-1 border rounded-xl border-transparent wrap-break-word'
            }
          >
            {todo.title}
          </p>
        )}
        <input
          type="checkbox"
          checked={todo.isDone}
          onChange={handleToggleDone}
          className="w-5"
          disabled={isEditing}
        />
      </label>
      <div className="flex gap-2">
        <button className="whitespace-nowrap" onClick={handleRemoveTodo}>
          Удалить задачу
        </button>
        {isEditing ? (
          <button
            onClick={() => {
              handleEditTodo(todo.id, editedTitle);
              setIsEditing(false);
            }}
          >
            Сохранить
          </button>
        ) : (
          <button
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Редактировать
          </button>
        )}
      </div>
    </li>
  );
}
