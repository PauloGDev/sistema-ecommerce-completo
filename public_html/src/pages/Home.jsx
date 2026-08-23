import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SecaoSobre from "../components/SecaoSobre";
import ProductCard from "../components/ProductCard";
import PageTitle from "../context/PageTitle";
import { useCatalog } from "../context/CatalogContext";

const Home = () => {
  const { products, loading, error, reload } = useCatalog();
  const featured = [...products].sort((a, b) => b.pedidos - a.pedidos).slice(0, 6);

  return (
    <div id="inicio">
      <PageTitle title="Sublime | Perfumes Fracionados" />
      <Hero />
      <SecaoSobre />

      <section id="produtos" className="mx-auto max-w-7xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Curadoria Sublime</span>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Mais desejados</h2>
            <p className="mt-3 max-w-2xl text-gray-400">
              Fragrâncias marcantes, selecionadas para transformar cada momento em uma experiência única.
            </p>
          </div>
          <Link to="/produtos" className="rounded-full border border-amber-400 px-6 py-3 text-center text-amber-300 transition hover:bg-amber-400 hover:text-black">
            Ver catálogo completo
          </Link>
        </motion.div>

        {loading && <CatalogMessage text="Carregando catálogo..." />}
        {error && <CatalogMessage text={error} action={reload} />}
        {!loading && !error && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>

      <section className="border-y border-white/10 bg-amber-400 px-6 py-16 text-center text-black">
        <h2 className="text-3xl font-bold md:text-4xl">Encontre a fragrância que combina com você</h2>
        <p className="mx-auto mt-4 max-w-2xl text-black/70">Escolha seu perfume, selecione o volume ideal e receba tudo com cuidado e discrição.</p>
        <Link to="/produtos" className="mt-8 inline-block rounded-full bg-black px-8 py-4 font-semibold text-white transition hover:scale-105">
          Explorar produtos
        </Link>
      </section>
    </div>
  );
};

const CatalogMessage = ({ text, action }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-gray-300" role="status" aria-live="polite">
    <p>{text}</p>
    {action && <button onClick={action} className="mt-4 rounded-full bg-amber-400 px-5 py-2 font-semibold text-black">Tentar novamente</button>}
  </div>
);

export default Home;
