type Props = {
  activeCategory: string;
};

const filters = ["Todos", "Especialidad", "Tradicional", "Molido"];

export default function StoreFilters({ activeCategory }: Props) {
  return (
    <div className="mb-10 flex flex-wrap gap-3">
      {filters.map((filter) => {
        const isActive = activeCategory === filter;

        return (
          <button
            key={filter}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              isActive
                ? "bg-stone-900 text-white"
                : "bg-stone-100 text-stone-700"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}