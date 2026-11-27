import { useState, useEffect } from "react";
import { getProductById } from "../services/api";

export default function ProductPage({ productId, onBack, onAddToCart }) {
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getProductById(productId)
      .then((data) => {
        setProduct(data);
        setActiveImage(data.images?.[0] || data.thumbnail);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) return <p className="status">Завантаження товару...</p>;
  if (error) return <p className="status error">{error}</p>;
  if (!product) return null;

  return (
    <section className="product-page">
      <button className="btn-secondary" onClick={onBack}>
        ← До каталогу
      </button>

      <div className="product-layout">
        <div className="gallery">
          <img src={activeImage} alt={product.title} className="gallery-main" />
          <div className="gallery-thumbs">
            {product.images?.map((img) => (
              <img
                key={img}
                src={img}
                alt=""
                className={img === activeImage ? "thumb active" : "thumb"}
                onClick={() => setActiveImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="product-details">
          <span className="card-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="product-desc">{product.description}</p>

          <div className="price-row">
            <span className="big-price">${product.price}</span>
            {product.discountPercentage > 0 && (
              <span className="discount-badge">
                -{product.discountPercentage}%
              </span>
            )}
          </div>

          <button className="btn-primary" onClick={() => onAddToCart(product)}>
            Додати в кошик
          </button>
        </div>
      </div>

      <div className="reviews">
        <h2>Відгуки ({product.reviews?.length || 0})</h2>
        {product.reviews?.length > 0 ? (
          product.reviews.map((rev, index) => (
            <div key={index} className="review-card">
              <div className="review-head">
                <strong>{rev.reviewerName}</strong>
                <span>★ {rev.rating}/5</span>
              </div>
              <p>{rev.comment}</p>
            </div>
          ))
        ) : (
          <p>Відгуків поки немає.</p>
        )}
      </div>
    </section>
  );
}
