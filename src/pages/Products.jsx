import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
export default function Products() {
  const { products, loading } = useShop();
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        `${p.name} ${p.brand} ${p.category}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, category, search, sort]);
  return (
    <section className="catalog-page">
      <div className="page-intro">
        <span className="eyebrow">THE CARTNEST STORE</span>
        <h1>Find your next favourite.</h1>
        <p>
          Useful things, lovely things, and everyday essentials — all in one
          place.
        </p>
      </div>
      <div className="catalog-tools">
        <label className="catalog-search">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or brands"
          />
        </label>
        <label className="sort-select">
          <SlidersHorizontal size={16} />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      <div className="category-pills">
        {[
          "All",
          "Fashion",
          "Electronics",
          "Grocery",
          "Beauty",
          "Home",
          "Sports",
          "Books",
        ].map((c) => (
          <button
            className={category === c ? "active" : ""}
            onClick={() => setCategory(c)}
            key={c}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="result-line">
        {loading ? "Loading…" : `${filtered.length} products found`}
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No products found</h2>
          <p>Try another search or category.</p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
