export default function Header({
  todos,
  searchText,
  setSearchText,
  removeDoneTodos,
}) {
  return (
    <div className="flex max-w-3xl w-full flex-col items-center justify-center space-y-5 mb-15">
      <h1 className="text-blue-500 font-bold text-5xl mb-10">Todo Pro V1</h1>
      <input
        className=" w-full bg-white border-2 border-stone-400 rounded-xl p-2 outline-none focus:border-blue-500 placeholder:text-stone-400 focus:placeholder:text-blue-300 "
        type="text"
        placeholder="Поиск по задачам..."
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
      />
      <ul className="flex w-full justify-between items-center">
        <li>
          Всего задач:{' '}
          <span className="font-semibold text-blue-500">{todos.length}</span>
        </li>
        <li>
          Активных:{' '}
          <span className="font-bold text-blue-800">
            {todos.filter((todo) => !todo.isDone).length}
          </span>
        </li>
        <li>
          Выполненных:{' '}
          <span className="font-semibold text-blue-300">
            {todos.filter((todo) => todo.isDone).length}
          </span>
        </li>
      </ul>
      <button
        className="border-2 border-blue-500 p-2 w-max  rounded-xl bg-blue-50 text-stone-600 ease-in-out transition-all duration-200 hover:bg-blue-200 hover:font-semibold "
        onClick={removeDoneTodos}
      >
        Удалить выполненные задачи
      </button>
    </div>
  );
}
