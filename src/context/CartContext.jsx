import {createContext, useContext, useEffect, useState} from "react";

const CartContext = createContext();

export function CartProvider({children}) {
  const [cartCount, setCartCount] = useState(0);

  // Load from localStorage safely
  useEffect(() => {
    if (typeof window !== "undefined") {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.length);
    }
  }, []);

  // Update count when cart changes
  const updateCart = () => {
    if (typeof window !== "undefined") {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.length);
    }
  };

  return (
    <CartContext.Provider value={{cartCount, updateCart}}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
