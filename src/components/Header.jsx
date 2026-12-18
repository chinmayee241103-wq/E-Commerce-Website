import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, UserRound, Search, MapPin } from "lucide-react";
import { useShop } from "../context/ShopContext";
export default function Header() {
  const { cartCount, user } = useShop();
  return (
    <>
      <div className="top-strip">
        <span>Big finds. Little prices.</span>
        <span>Free delivery on orders above ₹999</span>
        <span>Easy returns on selected products</span>
      </div>
      <header className="header">
        <Link to="/" className="logo">
          cart<span>nest</span>
          <i>.</i>
        </Link>
        <div className="delivery">
          <MapPin size={17} />
          <div>
            <small>Delivering to</small>
            <b>Bengaluru 560001</b>
          </div>
        </div>
        <form className="search-box" action="/products">
          <Search size={18} />
          <input
            name="search"
            placeholder="Search for products, brands and more"
          />
          <button>Search</button>
        </form>
        <div className="header-actions">
          <Link to={user ? "/account" : "/login"}>
            <UserRound size={19} />
            <span>{user ? user.name.split(" ")[0] : "Sign in"}</span>
          </Link>
          <Link to="/cart" className="cart-action">
            <ShoppingCart size={20} />
            <span>Cart</span>
            <b>{cartCount}</b>
          </Link>
        </div>
      </header>
      <nav className="category-nav">
        <NavLink to="/products">All products</NavLink>
        {[
          "Fashion",
          "Electronics",
          "Grocery",
          "Beauty",
          "Home",
          "Sports",
          "Books",
        ].map((cat) => (
          <NavLink key={cat} to={`/products?category=${cat}`}>
            {cat}
          </NavLink>
        ))}
        <NavLink to="/orders">My orders</NavLink>
      </nav>
    </>
  );
}
