import { Heart, PackageCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => (
  <footer className="border-t border-white/10 bg-black text-gray-400">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
      <div>
        <img src={assets.logo_branca} alt="Sublime Perfumes" className="w-36" />
        <p className="mt-4 max-w-sm text-sm leading-relaxed">Perfumes importados e fracionados para você descobrir novas fragrâncias no seu ritmo.</p>
      </div>
      <div>
        <h3 className="font-semibold text-white">Navegacao</h3>
        <div className="mt-4 flex flex-col gap-3 text-sm">
          <Link to="/" className="hover:text-amber-400">Início</Link>
          <Link to="/produtos" className="hover:text-amber-400">Produtos</Link>
          <Link to="/carrinho" className="hover:text-amber-400">Carrinho</Link>
          <Link to="/politica-de-privacidade" className="hover:text-amber-400">Privacidade</Link>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-white">Diferenciais</h3>
        <p className="mt-4 flex items-center gap-2 text-sm"><Sparkles size={18} className="text-amber-400" /> Curadoria de fragrâncias importadas</p>
        <p className="mt-3 flex items-center gap-2 text-sm"><Heart size={18} className="text-amber-400" /> Frascos preparados com cuidado</p>
        <p className="mt-3 flex items-center gap-2 text-sm"><PackageCheck size={18} className="text-amber-400" /> Envio cuidadoso e discreto</p>
      </div>
    </div>
    <div className="border-t border-white/10 px-6 py-6 text-center text-xs">© 2026 Sublime Perfumes Fracionados. Todos os direitos reservados.</div>
  </footer>
);

export default Footer;
