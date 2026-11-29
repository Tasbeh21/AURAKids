
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <div className="product-info">
        <h3>{product.title}</h3>

        <p>${product.price}</p>

        <Link
          to={`/products/${product.id}`}
          className="details-button"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
