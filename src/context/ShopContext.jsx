import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api from "../api";
const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cartnest-cart") || "[]"),
  );
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("cartnest-user") || "null"),
  );
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch(() =>
        setNotice(
          "Could not connect to the shop server. Start the backend and refresh.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  useEffect(
    () => localStorage.setItem("cartnest-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("cartnest-user", JSON.stringify(user)),
    [user],
  );

  function addToCart(product) {
    setCart((old) => {
      const found = old.find((item) => item._id === product._id);
      if (found)
        return old.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      return [...old, { ...product, quantity: 1 }];
    });
    setNotice("Added to your cart");
    setTimeout(() => setNotice(""), 1800);
  }
  function changeQuantity(id, amount) {
    setCart((old) =>
      old
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }
  function removeFromCart(id) {
    setCart((old) => old.filter((item) => item._id !== id));
  }
  function clearCart() {
    setCart([]);
  }
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );
  return (
    <ShopContext.Provider
      value={{
        products,
        setProducts,
        cart,
        user,
        setUser,
        loading,
        notice,
        addToCart,
        changeQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        total,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
export function useShop() {
  return useContext(ShopContext);
}
