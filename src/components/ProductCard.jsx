import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function ProductCard({ product }) {
  const { addToCart } = useShop();
  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-photo">
        <img src={product.image} alt={product.name} />
        <span>{product.tag}</span>
      </Link>
      <div className="product-copy">
        <small>
          {product.brand} · {product.category}
        </small>
        <Link to={`/products/${product._id}`} className="product-title">
          {product.name}
        </Link>
        <div className="rating">
          <Star size={13} fill="currentColor" /> {product.rating}
        </div>
        <div className="price-row">
          <div>
            <b>₹{product.price.toLocaleString("en-IN")}</b>
            {product.oldPrice > product.price && (
              <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
            )}
          </div>
          <button onClick={() => addToCart(product)} aria-label="Add to cart">
            <ShoppingCart size={17} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
