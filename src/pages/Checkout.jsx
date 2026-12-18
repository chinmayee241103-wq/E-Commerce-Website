import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import api from "../api";
function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
export default function Checkout() {
  const { cart, total, user, clearCart } = useShop();
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    name: user?.name || "",
    phone: "",
    line: "",
    city: "Bengaluru",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const delivery = total >= 999 ? 0 : 49;
  const grandTotal = total + delivery;
  function change(e) {
    setAddress({ ...address, [e.target.name]: e.target.value });
  }
  async function pay(e) {
    e.preventDefault();
    setError("");
    if (!user) {
      navigate("/login");
      return;
    }
    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }
    setBusy(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded)
        throw new Error(
          "Could not load Razorpay checkout. Check your internet connection.",
        );
      const items = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      }));
      const orderRes = await api.post("/payments/create-order", { items });
      const options = {
        key: orderRes.data.keyId,
        amount: orderRes.data.amount,
        currency: orderRes.data.currency,
        name: "CartNest",
        description: "Your CartNest order",
        order_id: orderRes.data.orderId,
        prefill: {
          name: address.name,
          email: user.email,
          contact: address.phone,
        },
        theme: { color: "#245b4b" },
        handler: async (response) => {
          try {
            await api.post("/payments/verify", { ...response, items, address });
            clearCart();
            navigate("/orders", { state: { justPlaced: true } });
          } catch (err) {
            setError(
              err.response?.data?.message ||
                "Payment verification failed. Please contact support with your payment ID.",
            );
          } finally {
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      };
      const checkout = new window.Razorpay(options);
      checkout.on("payment.failed", (response) => {
        setError(
          response.error?.description ||
            "Payment did not go through. Please try again.",
        );
        setBusy(false);
      });
      checkout.open();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Could not start payment.",
      );
      setBusy(false);
    }
  }
  if (!cart.length)
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <Link to="/products">Back to shopping</Link>
      </div>
    );
  return (
    <section className="checkout-page">
      <div className="page-intro">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Delivery details.</h1>
        <p>Enter where you would like your order delivered.</p>
      </div>
      <div className="checkout-layout">
        <form className="address-card" onSubmit={pay}>
          <h2>Delivery address</h2>
          <div className="form-grid">
            <label>
              Full name
              <input
                name="name"
                value={address.name}
                onChange={change}
                required
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                value={address.phone}
                onChange={change}
                required
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
              />
            </label>
            <label className="wide">
              Address
              <input
                name="line"
                value={address.line}
                onChange={change}
                required
                placeholder="House number, street, area"
              />
            </label>
            <label>
              City
              <input
                name="city"
                value={address.city}
                onChange={change}
                required
              />
            </label>
            <label>
              PIN code
              <input
                name="pincode"
                value={address.pincode}
                onChange={change}
                required
                pattern="[0-9]{6}"
                title="Enter a 6-digit PIN code"
              />
            </label>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-btn full" disabled={busy}>
            {busy
              ? "Opening secure checkout…"
              : `Pay ₹${grandTotal.toLocaleString("en-IN")}`}
          </button>
          <small>
            Razorpay test mode only. No real money is charged when using test
            credentials.
          </small>
        </form>
        <aside className="summary-card">
          <h2>Your order</h2>
          {cart.map((item) => (
            <div className="mini-order" key={item._id}>
              <img src={item.image} alt="" />
              <span>
                {item.name}
                <small>Qty: {item.quantity}</small>
              </span>
              <b>₹{(item.price * item.quantity).toLocaleString("en-IN")}</b>
            </div>
          ))}
          <div>
            <span>Subtotal</span>
            <b>₹{total.toLocaleString("en-IN")}</b>
          </div>
          <div>
            <span>Delivery</span>
            <b>{delivery ? "₹49" : "FREE"}</b>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <b>₹{grandTotal.toLocaleString("en-IN")}</b>
          </div>
        </aside>
      </div>
    </section>
  );
}
