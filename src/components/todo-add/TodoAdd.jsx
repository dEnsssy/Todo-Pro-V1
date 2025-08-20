import { useState } from 'react';

export default function TodoAdd({ addTodo }) {
  const [todoValue, setTodoValue] = useState('');

  const handleAdd = () => {
    if (!todoValue.trim()) return;
    addTodo(todoValue);
    setTodoValue('');
  };

  return (
    <div className="flex max-w-3xl flex-col w-full gap-5 mb-15">
      <h3 className="text-3xl font-semibold text-blue-500">
        Создать новую задачу
      </h3>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Название новой задачи..."
          className=" w-full bg-white border-2 border-stone-400 rounded-xl p-2 outline-none focus:border-blue-500 placeholder:text-stone-400 focus:placeholder:text-blue-300"
          value={todoValue}
          onChange={(e) => {
            setTodoValue(e.target.value);
          }}
        />
        <button
          className="border-2 border-blue-500 p-2 w-36 rounded-xl bg-blue-50 text-stone-600 ease-in-out transition-all duration-200 hover:bg-blue-200 hover:font-semibold "
          onClick={handleAdd}
        >
          Добавить
        </button>
      </div>
    </div>
  );
}
