import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Headphones, Zap } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
const categories = [
  [
    "Fashion",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
    "Wear it your way",
  ],
  [
    "Electronics",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    "Tech for every day",
  ],
  [
    "Grocery",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
    "Fresh everyday picks",
  ],
  [
    "Beauty",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    "A little self-care",
  ],
  [
    "Home",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500",
    "Make room for comfort",
  ],
  [
    "Sports",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
    "Move a little more",
  ],
];
export default function Home() {
  const { products, loading, notice } = useShop();
  const picks = products.slice(0, 8);
  return (
    <>
      {notice && <div className="toast">{notice}</div>}
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">YOUR EVERYDAY MARKETPLACE</span>
          <h1>
            Good finds.
            <br />
            <em>Great everyday</em>
            <br />
            prices.
          </h1>
          <p>
            From your morning coffee to your next favourite gadget — find the
            little things that make every day better.
          </p>
          <Link to="/products" className="primary-btn">
            Start exploring <ArrowRight size={18} />
          </Link>
          <div className="hero-note">
            Curated picks · Simple shopping · Secure checkout
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200"
            alt="Shopping bags and everyday finds"
          />
          <div className="hero-sticker">
            <b>One cart.</b>
            <span>So many finds.</span>
          </div>
        </div>
      </section>
      <section className="trust-row">
        <div>
          <Truck />
          <span>
            <b>Convenient delivery</b>
            <small>Right to your doorstep</small>
          </span>
        </div>
        <div>
          <ShieldCheck />
          <span>
            <b>Secure checkout</b>
            <small>Protected test payments</small>
          </span>
        </div>
        <div>
          <Headphones />
          <span>
            <b>Here to help</b>
            <small>Support when you need it</small>
          </span>
        </div>
        <div>
          <Zap />
          <span>
            <b>Everyday essentials</b>
            <small>All in one place</small>
          </span>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR CATEGORY</span>
            <h2>A little bit of everything.</h2>
          </div>
          <Link to="/products">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map(([name, image, sub]) => (
            <Link
              to={`/products?category=${name}`}
              className="category-tile"
              key={name}
            >
              <img src={image} alt="" />
              <div>
                <b>{name}</b>
                <small>{sub}</small>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section product-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CARTNEST EDIT</span>
            <h2>Popular right now.</h2>
            <p>Good things people are adding to their carts.</p>
          </div>
          <Link to="/products">
            Shop everything <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <p className="muted">Loading products…</p>
        ) : (
          <div className="product-grid">
            {picks.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
      <section className="bottom-banner">
        <div>
          <span className="eyebrow">A BETTER WAY TO BROWSE</span>
          <h2>
            Your next good find
            <br />
            is just around the corner.
          </h2>
          <Link to="/products" className="light-btn">
            Explore the store <ArrowRight size={17} />
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
          alt="Shopping online"
        />
      </section>
    </>
  );
}
