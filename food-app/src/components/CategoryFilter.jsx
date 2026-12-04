function CategoryFilter({ categories, selectedCategory, onSelect }) {
    return (
        <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-stone-300 dark:border-stone-700">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelect(category)}
                    className={`-mb-px border-b-2 pb-3 text-sm font-medium uppercase tracking-wider transition ${
                        selectedCategory === category
                            ? 'border-tomato text-tomato'
                            : 'border-transparent text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;
