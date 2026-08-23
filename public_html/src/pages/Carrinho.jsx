import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import PageTitle from "../context/PageTitle";
import { useCart } from "../context/CartContext";
import { useCatalog } from "../context/CatalogContext";
import { createOrder } from "../services/api";
import { formatCurrency } from "../utils/currency";

const FREE_SHIPPING_AT = 250;
const SHIPPING = 15;

const Carrinho = () => {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const { reload } = useCatalog();
  const [order, setOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const shipping = subtotal >= FREE_SHIPPING_AT || items.length === 0 ? 0 : SHIPPING;

  const finishOrder = async () => {
    setSubmitting(true);
    try {
      const createdOrder = await createOrder(items);
      setOrder(createdOrder);
      clearCart();
      await reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-24">
        <PageTitle title="Pedido confirmado" />
        <div className="max-w-lg rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-10 text-center" role="status" aria-live="polite">
          <CheckCircle2 className="mx-auto text-emerald-400" size={64} />
          <h1 className="mt-5 text-3xl font-bold">Pedido confirmado</h1>
          <p className="mt-3 text-gray-300">Seu pedido foi registrado com sucesso. Número <strong>{order.orderNumber}</strong>.</p>
          <p className="mt-2 text-sm text-gray-400">Total confirmado: {formatCurrency(order.total)}</p>
          <Link to="/produtos" className="mt-7 inline-block rounded-full bg-amber-400 px-7 py-3 font-semibold text-black">Continuar comprando</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-36">
      <PageTitle title="Carrinho" />
      <h1 className="text-4xl font-bold md:text-5xl">Seu carrinho</h1>
      <p className="mt-3 text-gray-400">Revise seus produtos antes de finalizar o pedido.</p>

      {items.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
          <ShoppingBag className="mx-auto text-gray-500" size={52} />
          <h2 className="mt-5 text-2xl font-semibold">O carrinho esta vazio</h2>
          <Link to="/produtos" className="mt-6 inline-block rounded-full bg-amber-400 px-7 py-3 font-semibold text-black">Ver produtos</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.key} className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center">
                <img src={item.imageUrl} alt={item.name} loading="lazy" decoding="async" className="h-32 w-full rounded-2xl object-cover sm:w-28" />
                <div className="flex-1">
                  <Link to={`/produtos/${item.slug}`} className="text-lg font-semibold hover:text-amber-400">{item.name}</Link>
                  <p className="mt-1 text-sm text-gray-400">{item.variationName}</p>
                  <p className="mt-2 font-semibold text-amber-400">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded-full border border-white/15">
                    <button aria-label="Diminuir quantidade" onClick={() => updateQuantity(item.key, item.quantity - 1)} className="p-3 hover:text-amber-400"><Minus size={16} /></button>
                    <span className="min-w-8 text-center">{item.quantity}</span>
                    <button aria-label="Aumentar quantidade" onClick={() => updateQuantity(item.key, item.quantity + 1)} className="p-3 hover:text-amber-400"><Plus size={16} /></button>
                  </div>
                  <button aria-label="Remover item" onClick={() => removeItem(item.key)} className="rounded-full p-3 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"><Trash2 size={19} /></button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-white/10 bg-white/5 p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-semibold">Resumo do pedido</h2>
            <div className="mt-6 space-y-4 text-gray-300">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between"><span>Frete</span><span>{shipping === 0 ? "Grátis" : formatCurrency(shipping)}</span></div>
              <div className="border-t border-white/10 pt-4 text-lg font-bold text-white"><div className="flex justify-between"><span>Total</span><span>{formatCurrency(subtotal + shipping)}</span></div></div>
            </div>
            <button disabled={submitting} onClick={finishOrder} className="mt-7 w-full rounded-full bg-amber-400 px-6 py-4 font-semibold text-black transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100">
              {submitting ? "Finalizando..." : "Finalizar pedido"}
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-gray-500">Confira os itens e valores antes de finalizar.</p>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Carrinho;
