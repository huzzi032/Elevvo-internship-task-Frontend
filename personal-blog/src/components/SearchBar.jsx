export default function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search posts by title..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search blog posts by title"
      />
    </div>
  );
}