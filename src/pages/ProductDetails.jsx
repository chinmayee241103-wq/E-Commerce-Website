import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
} from "lucide-react";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useShop();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch(() => setError("We could not find that product."));
  }, [id]);
  if (error)
    return (
      <div className="empty">
        <h2>{error}</h2>
        <Link to="/products">Back to shop</Link>
      </div>
    );
  if (!product) return <p className="loading-text">Loading product…</p>;
  return (
    <section className="detail-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={16} /> Back to products
      </Link>
      <div className="detail-layout">
        <div className="detail-photo">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-info">
          <span className="eyebrow">
            {product.category} / {product.brand}
          </span>
          <h1>{product.name}</h1>
          <div className="rating">
            <Star size={14} fill="currentColor" /> {product.rating}{" "}
            <span>Customer rating</span>
          </div>
          <div className="detail-price">
            ₹{product.price.toLocaleString("en-IN")}{" "}
            {product.oldPrice > product.price && (
              <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
            )}
          </div>
          <p>{product.description}</p>
          <div className="stock">
            {product.stock > 0
              ? `In stock · ${product.stock} available`
              : "Currently unavailable"}
          </div>
          <button
            className="primary-btn"
            disabled={!product.stock}
            onClick={() => {
              addToCart(product);
              navigate("/cart");
            }}
          >
            <ShoppingCart size={18} /> Add to cart
          </button>
          <div className="detail-perks">
            <span>
              <Truck /> Delivery to your doorstep
            </span>
            <span>
              <ShieldCheck /> Secure checkout
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
