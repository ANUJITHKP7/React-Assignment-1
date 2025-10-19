export default function FilterBar({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  sortOption,
  setSortOption,
  categories,
}) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 bg-gray-100 rounded-md shadow">
      <input
        type="text"
        placeholder="Search products..."
        className="border p-2 rounded w-full sm:w-1/3"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <select
        className="border p-2 rounded"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="priceLow">Price: Low → High</option>
        <option value="priceHigh">Price: High → Low</option>
        <option value="ratingHigh">Rating: High → Low</option>
      </select>
    </div>
  );
}
