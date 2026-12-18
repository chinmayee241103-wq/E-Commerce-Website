import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PackageCheck } from "lucide-react";
import api from "../api";
import { useShop } from "../context/ShopContext";
export default function Orders() {
  const { user } = useShop();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const location = useLocation();
  useEffect(() => {
    if (user)
      api
        .get("/payments/my-orders")
        .then((r) => setOrders(r.data))
        .catch(() => setError("Could not load your orders."));
  }, [user]);
  if (!user)
    return (
      <div className="empty">
        <h2>Sign in to view your orders.</h2>
        <Link to="/login">Sign in</Link>
      </div>
    );
  return (
    <section className="orders-page">
      <div className="page-intro">
        {location.state?.justPlaced && (
          <div className="success-note">
            <PackageCheck /> Your payment was verified and your order is
            confirmed.
          </div>
        )}
        <span className="eyebrow">YOUR CARTNEST ACCOUNT</span>
        <h1>Your orders.</h1>
        <p>All your recent purchases, in one place.</p>
      </div>
      {error && <p className="form-error">{error}</p>}
      {!orders.length && !error ? (
        <div className="empty">
          <PackageCheck size={36} />
          <h2>No orders just yet.</h2>
          <Link to="/products" className="primary-btn">
            Find something good
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-head">
                <div>
                  <small>ORDER PLACED</small>
                  <b>{new Date(order.createdAt).toLocaleDateString("en-IN")}</b>
                </div>
                <div>
                  <small>ORDER ID</small>
                  <b>{order._id.slice(-8).toUpperCase()}</b>
                </div>
                <span className="order-status">{order.orderStatus}</span>
              </div>
              <div className="order-items">
                {order.items.map((item, i) => (
                  <div key={i}>
                    <img src={item.image} alt="" />
                    <span>
                      {item.name}
                      <small>Qty: {item.quantity}</small>
                    </span>
                  </div>
                ))}
              </div>
              <div className="order-foot">
                <span>Paid · Razorpay</span>
                <b>₹{order.total.toLocaleString("en-IN")}</b>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
