import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { fetchProducts } from "../services/api";

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setProducts(await fetchProducts());
    } catch {
      setError("Não foi possível carregar o catálogo agora. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const categories = useMemo(
    () => [...new Set(products.flatMap((product) => product.categorias || []))].sort(),
    [products],
  );

  const value = useMemo(
    () => ({ products, categories, loading, error, reload: loadProducts }),
    [products, categories, loading, error, loadProducts],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error("useCatalog precisa estar dentro de CatalogProvider");
  return context;
}
