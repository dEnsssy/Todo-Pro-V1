import TodoItem from './TodoItem';

export default function TodoList({
  todos,
  handleToggleDone,
  handleRemoveTodo,
  handleEditTodo,
}) {
  return (
    <div className="max-w-3xl w-full space-y-2">
      <h3 className="text-3xl font-semibold text-blue-500">Список задач:</h3>
      {todos.length > 0 ? (
        <ul className="space-y-5 ">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              handleToggleDone={() => handleToggleDone(todo.id)}
              handleRemoveTodo={() => handleRemoveTodo(todo.id)}
              handleEditTodo={handleEditTodo}
            />
          ))}
        </ul>
      ) : (
        <p className={'w-full max-w-sm font-semibold'}>Задач нет.</p>
      )}
    </div>
  );
}
