export default function TodoFilters({ activeFilter, setActiveFilter }) {
  const filters = [
    { key: 'all', label: 'Все задачи' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Завершённые' },
  ];
  return (
    <div className="mb-5 w-full max-w-3xl flex items-center justify-between border-2 border-stone-400 p-1.5 rounded-2xl">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => setActiveFilter(filter.key)}
          className={`${
            activeFilter === filter.key ? 'bg-blue-200' : 'bg-transparent'
          } p-2 rounded-2xl font-semibold transition-colors ease-in-out duration-400
          `}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
