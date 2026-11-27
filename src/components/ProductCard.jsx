export default function ProductCard({ product, onOpenProduct, onAddToCart }) {
  return (
    <article className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="card-img"
        onClick={() => onOpenProduct(product.id)}
      />
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h3 className="card-title" onClick={() => onOpenProduct(product.id)}>
          {product.title}
        </h3>
        <div className="card-meta">
          <span className="card-price">${product.price}</span>
          <span className="card-rating">★ {product.rating}</span>
        </div>
        <button className="btn-primary" onClick={() => onAddToCart(product)}>
          У кошик
        </button>
      </div>
    </article>
  );
}
