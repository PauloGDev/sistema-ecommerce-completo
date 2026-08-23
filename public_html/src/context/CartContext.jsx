import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "sublime-cart";
const CartContext = createContext(null);

function initialCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(initialCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product, variation, quantity = 1) => {
    const key = `${product.id}:${variation?.id || "base"}`;
    const price = Number(variation?.preco ?? product.precoBase ?? product.precoMinimo);

    setItems((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing) {
        return current.map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: Number.isFinite(item.stock)
                  ? Math.min(item.stock, item.quantity + quantity)
                  : item.quantity + quantity,
              }
            : item,
        );
      }
      return [
        ...current,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.nome,
          imageUrl: product.imagemUrl,
          variationId: variation?.id || null,
          variationName: variation?.nome || "Único",
          price,
          quantity,
          stock: variation?.estoque ?? product.estoque ?? 0,
        },
      ];
    });
  };

  const updateQuantity = (key, quantity) => {
    if (quantity <= 0) {
      setItems((current) => current.filter((item) => item.key !== key));
      return;
    }
    setItems((current) => current.map((item) => (
      item.key === key
        ? { ...item, quantity: Number.isFinite(item.stock) ? Math.min(item.stock, quantity) : quantity }
        : item
    )));
  };

  const removeItem = (key) => setItems((current) => current.filter((item) => item.key !== key));
  const clearCart = () => setItems([]);

  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({ items, count, subtotal, addItem, updateQuantity, removeItem, clearCart }),
    [items, count, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de CartProvider");
  return context;
}
