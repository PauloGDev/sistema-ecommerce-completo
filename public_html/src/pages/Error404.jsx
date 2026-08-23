import { Link } from "react-router-dom";

const Error404 = () => (
  <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Erro 404</span>
    <h1 className="mt-4 text-4xl font-bold">Página não encontrada</h1>
    <p className="mt-3 text-gray-400">A página que você procura não foi encontrada.</p>
    <Link to="/" className="mt-7 rounded-full bg-amber-400 px-7 py-3 font-semibold text-black">Voltar ao inicio</Link>
  </div>
);

export default Error404;
