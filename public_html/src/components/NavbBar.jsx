import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { assets } from "../assets/assets";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Início" },
  { to: "/produtos", label: "Produtos" },
  { to: "/sobre", label: "Sobre" },
  { to: "/dashboard", label: "Dashboard" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition ${scrolled || open ? "border-white/10 bg-gray-950/95 py-3 shadow-xl backdrop-blur" : "border-transparent bg-transparent py-5"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link to="/" aria-label="Página inicial"><img src={assets.logo} className="w-32 md:w-40" alt="Sublime Perfumes" /></Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => <Link key={link.to} to={link.to} aria-current={location.pathname === link.to ? "page" : undefined} className={`text-sm font-medium transition hover:text-amber-400 ${location.pathname === link.to ? "text-amber-400" : "text-white"}`}>{link.label}</Link>)}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/carrinho" className="relative rounded-full border border-white/15 p-3 transition hover:border-amber-400 hover:text-amber-400" aria-label={`Carrinho com ${count} ${count === 1 ? "item" : "itens"}`}>
            <ShoppingBag size={20} />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-xs font-bold text-black">{count}</span>}
          </Link>
          <button onClick={() => setOpen((value) => !value)} className="rounded-full border border-white/15 p-3 md:hidden" aria-label="Alternar menu" aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && <div id="mobile-menu" className="mx-6 mt-3 flex flex-col gap-1 rounded-2xl border border-white/10 bg-gray-900 p-3 md:hidden">{links.map((link) => <Link key={link.to} to={link.to} aria-current={location.pathname === link.to ? "page" : undefined} className="rounded-xl px-4 py-3 hover:bg-white/5 hover:text-amber-400">{link.label}</Link>)}</div>}
    </header>
  );
};

export default Navbar;
