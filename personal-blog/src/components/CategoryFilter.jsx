export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filter" role="list">
      {categories.map((cat) => (
        <button
          key={cat}
          className={cat === selected ? "active" : ""}
          onClick={() => onSelect(cat)}
          aria-pressed={cat === selected}
          role="listitem"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}