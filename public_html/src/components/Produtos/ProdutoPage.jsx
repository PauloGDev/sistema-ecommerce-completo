import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { toast } from "react-toastify";
import { useCatalog } from "../../context/CatalogContext";
import { useCart } from "../../context/CartContext";
import PageTitle from "../../context/PageTitle";
import { formatCurrency } from "../../utils/currency";

const ProdutoPage = () => {
  const { slug } = useParams();
  const { products, loading, error } = useCatalog();
  const { addItem } = useCart();
  const product = products.find((item) => item.slug === slug);
  const [selectedVariationId, setSelectedVariationId] = useState(null);

  useEffect(() => {
    setSelectedVariationId(product?.variacoes?.[0]?.id ?? null);
  }, [product]);

  if (loading) return <PageState text="Carregando produto..." />;
  if (error) return <PageState text={error} />;
  if (!product) return <PageState text="Produto não encontrado." back />;

  const selectedVariation = product.variacoes.find((variation) => variation.id === selectedVariationId);
  const price = selectedVariation?.preco ?? product.precoBase;

  const addToCart = () => {
    addItem(product, selectedVariation, 1);
    toast.success(`${product.nome} foi adicionado ao carrinho.`);
  };

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32">
      <PageTitle title={product.nome} />
      <Link to="/produtos" className="mb-8 inline-flex items-center gap-2 text-gray-400 transition hover:text-amber-400">
        <ArrowLeft size={18} /> Voltar ao catálogo
      </Link>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-gray-800 to-black p-6 shadow-2xl">
          <img src={product.imagemUrl} alt={product.nome} decoding="async" className="aspect-[4/5] h-full w-full rounded-2xl object-cover" />
        </div>

        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {product.categorias.map((category) => <span key={category} className="rounded-full bg-amber-400/10 px-3 py-1 text-sm text-amber-300">{category}</span>)}
          </div>
          <h1 className="text-4xl font-bold md:text-6xl">{product.nome}</h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">{product.descricao}</p>

          <div className="mt-9">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-400">Escolha o volume</p>
            <div className="flex flex-wrap gap-3">
              {product.variacoes.map((variation) => {
                const active = variation.id === selectedVariationId;
                return (
                  <button key={variation.id} onClick={() => setSelectedVariationId(variation.id)} className={`rounded-2xl border px-5 py-3 text-left transition ${active ? "border-amber-400 bg-amber-400 text-black" : "border-white/15 bg-white/5 hover:border-amber-400/60"}`}>
                    <span className="block font-semibold">{variation.nome}</span>
                    <span className={`text-sm ${active ? "text-black/70" : "text-gray-400"}`}>{formatCurrency(variation.preco)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-400">Valor selecionado</p>
              <p className="text-3xl font-bold text-amber-400">{formatCurrency(price)}</p>
            </div>
            <button onClick={addToCart} disabled={!selectedVariation || selectedVariation.estoque <= 0} className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-4 font-semibold text-black transition hover:scale-105 disabled:hover:scale-100">
              <ShoppingBag size={20} /> Adicionar ao carrinho
            </button>
          </div>

          <ul className="mt-8 grid gap-3 text-sm text-gray-300 sm:grid-cols-3">
            {["Curadoria especial", "Estoque atualizado", "Envio discreto"].map((item) => <li key={item} className="flex items-center gap-2"><Check size={16} className="text-amber-400" />{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

const PageState = ({ text, back }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center" role="status" aria-live="polite">
    <p className="text-xl text-gray-300">{text}</p>
    {back && <Link to="/produtos" className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black">Voltar ao catálogo</Link>}
  </div>
);

export default ProdutoPage;
