import { useEffect, useState } from 'react';
import Header from './components/header/Header';
import TodoAdd from './components/todo-add/TodoAdd';
import TodoList from './components/todo-list/TodoList';
import TodoFilters from './components/todo-filters/TodoFilters';

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchText, setSearchText] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todoValue) => {
    const newTodo = {
      id: Date.now(),
      title: todoValue,
      isDone: false,
    };

    const updateTodos = [...todos, newTodo];
    setTodos(updateTodos);
  };

  const handleToggleDone = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    );
    setTodos(updatedTodos);
  };

  const handleRemoveTodo = (id) => {
    const updatedTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(updatedTodos);
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'active') return !todo.isDone && matchesSearch;
    if (activeFilter === 'completed') return todo.isDone && matchesSearch;
  });

  const removeDoneTodos = () => {
    const updatedTodosAfterRemove = todos.filter((todo) => !todo.isDone);
    setTodos(updatedTodosAfterRemove);
  };

  const handleEditTodo = (id, newTitle) => {
    const updatedTodosAfterEdit = todos.map((todo) =>
      todo.id === id ? { ...todo, title: newTitle } : todo
    );
    setTodos(updatedTodosAfterEdit);
  };

  return (
    <div className="p-32 flex justify-center flex-col items-center ">
      <Header
        todos={todos}
        searchText={searchText}
        setSearchText={setSearchText}
        removeDoneTodos={removeDoneTodos}
      />
      <TodoAdd addTodo={addTodo} />
      <TodoFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <TodoList
        todos={filteredTodos}
        handleToggleDone={handleToggleDone}
        handleRemoveTodo={handleRemoveTodo}
        handleEditTodo={handleEditTodo}
      />
    </div>
  );
}
