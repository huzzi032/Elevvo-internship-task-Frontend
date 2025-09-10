import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import SearchBar from "./components/SearchBar";
import BlogList from "./components/BlogList";


const blogPosts = [
  {
    id: 1,
    title: "Exploring React Hooks",
    image: "src/assets/react-hooks-best-practices-lead_.jpg",
    description: "A beginner's guide to understanding React Hooks and how to use them.",
    date: "2025-08-01",
    category: "Tech",
  },
  {
    id: 2,
    title: "My Trip to Kashmir",
    image: "src/assets/kashmir.jpeg",
    description: "Sharing my amazing travel experiences in Japan.",
    date: "2025-07-15",
    category: "Travel",
  },
  {
    id: 3,
    title: "Delicious Vegan Recipes",
    image: "src/assets/download.jpeg",
    description: "Tasty and easy vegan recipes you can try at home.",
    date: "2025-06-20",
    category: "Food",
  },
  {
    id: 4,
    title: "Understanding JavaScript Closures",
    image: "src/assets/js.png",
    description: "Deep dive into closures in JavaScript with examples.",
    date: "2025-08-10",
    category: "Tech",
  },
  {
    id: 5,
    title: "Backpacking in Europe",
    image: "src/assets/packing.jpeg",
    description: "Tips and stories from my backpacking trip across Europe.",
    date: "2025-07-05",
    category: "Travel",
  },
  {
    id: 6,
    title: "Baking the Perfect Bread",
    image: "src/assets/bread.jpeg",
    description: "Step-by-step guide to baking delicious homemade bread.",
    date: "2025-06-30",
    category: "Food",
  },
  // Add more posts here as needed
];

/* Categories including "All" */
const categories = ["All", "Tech", "Travel", "Food"];

const POSTS_PER_PAGE = 4;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts by category and search term
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = post.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  // Reset page if filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  return (
    <main>
      <Header />
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
      <BlogList posts={paginatedPosts} />

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="pagination" aria-label="Pagination Navigation">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
              aria-current={currentPage === i + 1 ? "page" : undefined}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
    </main>
  );
}