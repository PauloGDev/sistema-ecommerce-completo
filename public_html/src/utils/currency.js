export const formatCurrency = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value || 0));

export const productStartingPrice = (product) =>
  product?.precoMinimo ?? product?.precoBase ?? 0;
