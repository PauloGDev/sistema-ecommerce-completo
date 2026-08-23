import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CartProvider, useCart } from "./CartContext";

const product = {
  id: 1,
  slug: "produto",
  nome: "Produto",
  imagemUrl: "/produto.svg",
};

const variation = {
  id: 10,
  nome: "2 mL",
  preco: 30,
  estoque: 2,
};

function CartProbe() {
  const { addItem, count, subtotal, updateQuantity, items } = useCart();
  return (
    <div>
      <span data-testid="count">{count}</span>
      <span data-testid="subtotal">{subtotal}</span>
      <button onClick={() => addItem(product, variation)}>Adicionar</button>
      <button onClick={() => items[0] && updateQuantity(items[0].key, 10)}>Aumentar</button>
    </div>
  );
}

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("soma itens e subtotal", () => {
    render(<CartProvider><CartProbe /></CartProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));
    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));

    expect(screen.getByTestId("count")).toHaveTextContent("2");
    expect(screen.getByTestId("subtotal")).toHaveTextContent("60");
  });

  it("não permite quantidade superior ao estoque conhecido", () => {
    render(<CartProvider><CartProbe /></CartProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));
    fireEvent.click(screen.getByRole("button", { name: "Aumentar" }));

    expect(screen.getByTestId("count")).toHaveTextContent("2");
  });
});
