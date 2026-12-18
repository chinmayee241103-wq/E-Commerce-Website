import React from "react";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link to="/" className="logo">
          cart<span>nest</span>
          <i>.</i>
        </Link>
        <p>Everyday shopping, made a little easier.</p>
      </div>
      <div>
        <b>Shop</b>
        <Link to="/products">All products</Link>
        <Link to="/products?category=Electronics">Electronics</Link>
        <Link to="/products?category=Grocery">Groceries</Link>
      </div>
      <div>
        <b>Help</b>
        <Link to="/orders">Track orders</Link>
        <Link to="/account">Your account</Link>
        <span>support@cartnest.example</span>
      </div>
      <small>© 2026 CartNest · Student full-stack project</small>
    </footer>
  );
}
