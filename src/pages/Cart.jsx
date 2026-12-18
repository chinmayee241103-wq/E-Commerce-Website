import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function Cart() {
  const { cart, changeQuantity, removeFromCart, total } = useShop();
  const navigate = useNavigate();
  return (
    <section className="cart-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR CART</span>
        <h1>Good choices so far.</h1>
        <p>Check your items before moving to checkout.</p>
      </div>
      {!cart.length ? (
        <div className="empty">
          <ShoppingBag size={36} />
          <h2>Your cart is waiting for something good.</h2>
          <Link className="primary-btn" to="/products">
            Explore products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item._id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <small>{item.brand}</small>
                  <h3>{item.name}</h3>
                  <b>₹{item.price.toLocaleString("en-IN")}</b>
                  <div className="qty-control">
                    <button onClick={() => changeQuantity(item._id, -1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item._id, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  <Trash2 size={17} />
                </button>
              </article>
            ))}
          </div>
          <aside className="summary-card">
            <h2>Order summary</h2>
            <div>
              <span>Subtotal</span>
              <b>₹{total.toLocaleString("en-IN")}</b>
            </div>
            <div>
              <span>Delivery</span>
              <b>{total >= 999 ? "FREE" : "₹49"}</b>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <b>
                ₹{(total + (total >= 999 ? 0 : 49)).toLocaleString("en-IN")}
              </b>
            </div>
            <button
              className="primary-btn full"
              onClick={() => navigate("/checkout")}
            >
              Continue to checkout
            </button>
            <small>Payment is processed securely in Razorpay test mode.</small>
          </aside>
        </div>
      )}
    </section>
  );
}
