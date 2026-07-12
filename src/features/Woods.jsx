import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import Card from "../components/molecule/card";
import CardData from "../sampleData/cardData";

const WoodsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  // Filter and sort the wood list dynamically
  const processedWoods = useMemo(() => {
    let result = [...CardData];

    // 1. Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (wood) =>
          wood.name.toLowerCase().includes(q) ||
          wood.origin.toLowerCase().includes(q) ||
          wood.description.toLowerCase().includes(q) ||
          wood.color.toLowerCase().includes(q)
      );
    }

    // 2. Category filter
    if (activeCategory !== "All") {
      result = result.filter(
        (wood) => wood.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    // 3. Sorting
    if (sortOption === "price-asc") {
      result.sort((a, b) => a.pricePerUnit - b.pricePerUnit);
    } else if (sortOption === "price-desc") {
      result.sort((a, b) => b.pricePerUnit - a.pricePerUnit);
    } else if (sortOption === "density-desc") {
      result.sort((a, b) => b.density - a.density);
    }

    return result;
  }, [searchQuery, activeCategory, sortOption]);

  return (
    <div className="catalog-container">
      {/* Catalog Branding Head */}
      <div className="catalog-header">
        <span className="section-tag">Timber Vault</span>
        <h1>Exotic Timber & Hardwood Catalog</h1>
        <p>
          Browse our certified selection of seasoned structural timbers and exquisite furniture-grade woods. All species are currently stored in our Noida drying yards.
        </p>
      </div>

      {/* Catalog Filter Controls */}
      <div className="catalog-controls">
        {/* Search */}
        <div className="search-bar-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search teak, rosewood, origin..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Pills */}
        <div className="filter-pills">
          {["All", "Hardwood", "Softwood"].map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown */}
        <div className="sort-container">
          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)" }}>Sort By:</span>
          <select
            className="sort-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="density-desc">Density: Dense to Light</option>
          </select>
        </div>
      </div>

      {/* Card Grid Output */}
      {processedWoods.length > 0 ? (
        <div className="cardsClass">
          {processedWoods.map((item) => (
            <Card key={item._id || item.id} item={item} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <h3 style={{ fontStyle: "italic", color: "var(--text-muted)", fontWeight: "500" }}>
            No timber species found matching your current filters.
          </h3>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
              setSortOption("default");
            }}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "var(--wood-primary)",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default WoodsPage;