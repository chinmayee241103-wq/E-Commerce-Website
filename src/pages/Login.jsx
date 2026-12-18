import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import api from "../api";
export default function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { setUser } = useShop();
  const navigate = useNavigate();
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("cartnest-token", res.data.token);
      localStorage.setItem("cartnest-user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      navigate("/account");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not connect to the server.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="auth-page">
      <div className="auth-art">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
          alt="Online shopping"
        />
        <div>
          <span className="eyebrow">A GOOD PLACE TO START</span>
          <h2>
            Find the things
            <br />
            you love.
          </h2>
        </div>
      </div>
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">WELCOME TO CARTNEST</span>
        <h1>
          {mode === "login" ? "Good to see you." : "Create your account."}
        </h1>
        <p>
          {mode === "login"
            ? "Sign in to check out and keep track of your orders."
            : "A few details and you are ready to shop."}
        </p>
        {mode === "register" && (
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={change}
              required
              placeholder="Your name"
            />
          </label>
        )}
        <label>
          Email address
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            required
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={change}
            minLength="6"
            required
            placeholder="At least 6 characters"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn full" disabled={busy}>
          {busy
            ? "Please wait…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>
        <p className="switch-auth">
          {mode === "login" ? "New to CartNest?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <small>Your password is securely hashed by the backend.</small>
      </form>
    </section>
  );
}
