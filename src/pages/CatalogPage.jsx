import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const LIMIT = 12;

export default function CatalogPage({ onOpenProduct, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");

    getProducts({ limit: LIMIT, skip: (page - 1) * LIMIT, search, category })
      .then((data) => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [page, search, category]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating-desc") return b.rating - a.rating;
    return 0;
  });

  const totalPages = Math.ceil(total / LIMIT);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCategory("");
    setPage(1);
  }

  function handleCategoryChange(e) {
    setCategory(e.target.value);
    setSearch("");
    setPage(1);
  }

  return (
    <section>
      <div className="filters">
        <input
          type="text"
          placeholder="Пошук товарів..."
          value={search}
          onChange={handleSearchChange}
        />

        <select value={category} onChange={handleCategoryChange}>
          <option value="">Усі категорії</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Без сортування</option>
          <option value="price-asc">Ціна: від дешевих</option>
          <option value="price-desc">Ціна: від дорогих</option>
          <option value="rating-desc">Рейтинг: найвищий</option>
        </select>
      </div>

      {loading && <p className="status">Завантаження товарів...</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && !error && sortedProducts.length === 0 && (
        <p className="status">Товарів за вашим запитом не знайдено.</p>
      )}

      {!loading && !error && sortedProducts.length > 0 && (
        <>
          <div className="grid">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}
