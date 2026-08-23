import { afterEach, describe, expect, it, vi } from "vitest";
import { createOrder, fetchDashboard, fetchProducts } from "./api";

function response(body, options = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    json: vi.fn().mockResolvedValue(body),
  };
}

describe("API do ecommerce", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("retorna apenas produtos ativos", async () => {
    const fetchMock = vi.fn().mockResolvedValue(response({
      produtos: [
        { id: 1, nome: "Ativo", ativo: true },
        { id: 2, nome: "Inativo", ativo: false },
      ],
    }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchProducts()).resolves.toEqual([{ id: 1, nome: "Ativo", ativo: true }]);
    expect(fetchMock).toHaveBeenCalledWith("/api/produtos?size=100", expect.any(Object));
  });

  it("envia somente identificadores e quantidades ao criar o pedido", async () => {
    const fetchMock = vi.fn().mockResolvedValue(response({ orderNumber: "SUB-000001" }, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    await createOrder([{
      productId: 7,
      variationId: 21,
      quantity: 2,
      price: 0.01,
      name: "Valor do navegador não deve ser enviado",
    }]);

    expect(fetchMock).toHaveBeenCalledWith("/api/checkout/orders", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ items: [{ productId: 7, variationId: 21, quantity: 2 }] }),
    }));
  });

  it("carrega os dados consolidados do dashboard", async () => {
    const dashboard = {
      summary: { activeProducts: 9, totalOrders: 3, revenue: 199.9 },
      products: [],
      recentOrders: [],
    };
    const fetchMock = vi.fn().mockResolvedValue(response(dashboard));
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchDashboard()).resolves.toEqual(dashboard);
    expect(fetchMock).toHaveBeenCalledWith("/api/dashboard", expect.any(Object));
  });

  it("exibe a mensagem devolvida pelo backend", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response(
      { message: "Estoque insuficiente." },
      { ok: false, status: 400 },
    )));

    await expect(createOrder([])).rejects.toThrow("Estoque insuficiente.");
  });
});
