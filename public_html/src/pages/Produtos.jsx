import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import PageTitle from "../context/PageTitle";
import { useCatalog } from "../context/CatalogContext";

const Produtos = () => {
  const { products, categories, loading, error, reload } = useCatalog();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [sort, setSort] = useState("popular");

  const filtered = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("pt-BR");
    return products
      .filter((product) => !normalized || `${product.nome} ${product.descricao}`.toLocaleLowerCase("pt-BR").includes(normalized))
      .filter((product) => category === "Todos" || product.categorias.includes(category))
      .sort((a, b) => {
        if (sort === "price-asc") return Number(a.precoMinimo) - Number(b.precoMinimo);
        if (sort === "price-desc") return Number(b.precoMinimo) - Number(a.precoMinimo);
        if (sort === "name") return a.nome.localeCompare(b.nome, "pt-BR");
        return b.pedidos - a.pedidos;
      });
  }, [products, search, category, sort]);

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-36">
      <PageTitle title="Produtos" />
      <header className="mb-10">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Colecao Sublime</span>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Catalogo de perfumes</h1>
        <p className="mt-4 max-w-2xl text-gray-400">Pesquise por suas notas favoritas e encontre o perfume ideal para cada ocasião.</p>
      </header>

      <div className="mb-10 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 md:grid-cols-[1fr_auto_auto]">
        <input aria-label="Buscar fragrância" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar fragrância..." className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none transition focus:border-amber-400" />
        <select aria-label="Filtrar por categoria" value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-white/10 bg-gray-900 px-4 py-3 outline-none">
          <option>Todos</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select aria-label="Ordenar produtos" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-white/10 bg-gray-900 px-4 py-3 outline-none">
          <option value="popular">Mais populares</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
          <option value="name">Nome</option>
        </select>
      </div>

      {loading && <Status text="Carregando produtos..." />}
      {error && <Status text={error} action={reload} />}
      {!loading && !error && filtered.length === 0 && <Status text="Nenhum produto corresponde aos filtros." />}
      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
};

const Status = ({ text, action }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center text-gray-300" role="status" aria-live="polite">
    <p>{text}</p>
    {action && <button onClick={action} className="mt-4 rounded-full bg-amber-400 px-5 py-2 font-semibold text-black">Tentar novamente</button>}
  </div>
);

export default Produtos;
