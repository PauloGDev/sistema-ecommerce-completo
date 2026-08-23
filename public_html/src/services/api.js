const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { Accept: "application/json", "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new Error("Não foi possível conectar ao servidor. Tente novamente em instantes.");
  }

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "Não foi possível concluir a solicitação.");
  }

  return response.status === 204 ? null : response.json();
}

export async function fetchProducts() {
  const data = await request("/api/produtos?size=100");
  return data.produtos.filter((product) => product.ativo);
}

export function fetchProductBySlug(slug) {
  return request(`/api/produtos/slug/${encodeURIComponent(slug)}`);
}

export function createOrder(items) {
  return request("/api/checkout/orders", {
    method: "POST",
    body: JSON.stringify({
      items: items.map((item) => ({
        productId: item.productId,
        variationId: item.variationId,
        quantity: item.quantity,
      })),
    }),
  });
}

export function fetchDashboard() {
  return request("/api/dashboard");
}
