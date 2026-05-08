import './CategoryFilter.css';

export default function CategoryFilter({ categories, selected, onSelect }) {
  const isSelected = (category) => {
    if (Array.isArray(selected)) {
      return selected.includes(category);
    }
    return selected === category;
  };

  return (
    <div className="filter-bar">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-chip ${isSelected(category) ? 'active' : ''}`}
          onClick={() => onSelect(category)}
          type="button"
        >
          {category}
        </button>
      ))}
      {typeof selected !== 'object' && (
        <button
          className={`filter-chip ${selected === 'todas' ? 'active' : ''}`}
          onClick={() => onSelect('todas')}
          type="button"
        >
          Todas
        </button>
      )}
    </div>
  );
}
