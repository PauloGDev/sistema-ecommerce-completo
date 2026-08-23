import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  CircleDollarSign,
  LayoutDashboard,
  PackageCheck,
  ReceiptText,
  RefreshCw,
  Search,
  ShoppingBag,
  Store,
  TrendingUp,
} from "lucide-react";
import { assets } from "../assets/assets";
import PageTitle from "../context/PageTitle";
import { fetchDashboard } from "../services/api";
import { formatCurrency } from "../utils/currency";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [section, setSection] = useState(() => window.location.hash.replace("#", "") || "overview");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await fetchDashboard());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      setSection(["overview", "products", "orders"].includes(hash) ? hash : "overview");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const changeSection = (nextSection) => {
    window.location.hash = nextSection;
    setSection(nextSection);
  };

  const sectionMeta = {
    overview: { eyebrow: "Visão geral", title: "Dashboard", description: "Indicadores consolidados da operação" },
    products: { eyebrow: "Catálogo", title: "Produtos e estoque", description: "Acompanhe disponibilidade, preços e desempenho" },
    orders: { eyebrow: "Operação", title: "Pedidos", description: "Consulte as movimentações registradas" },
  }[section];

  const highestOrderCount = useMemo(
    () => Math.max(...(data?.products || []).map((product) => product.orders), 1),
    [data],
  );

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 lg:grid lg:grid-cols-[248px_1fr]">
      <PageTitle title="Dashboard | Sublime" />
      <DashboardSidebar section={section} changeSection={changeSection} data={data} />

      <div className="min-w-0">
        <header className="border-b border-white/10 bg-[#0a0f1b]/90 px-5 py-5 backdrop-blur md:px-8">
          <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">{sectionMeta.eyebrow}</p>
              <h1 className="mt-1 text-2xl font-bold md:text-3xl">{sectionMeta.title}</h1>
              <p className="mt-1 hidden text-sm text-slate-500 md:block">{sectionMeta.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" className="hidden items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-amber-400/50 hover:text-white sm:inline-flex">
                Ver loja <ArrowUpRight size={16} />
              </Link>
              <button onClick={loadDashboard} disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60">
                <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                <span className="hidden sm:inline">Atualizar</span>
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">
          {loading && !data && <DashboardLoading />}
          {error && !data && <DashboardError message={error} retry={loadDashboard} />}
          {data && (
            <>
              {section === "overview" && <DashboardOverview data={data} highestOrderCount={highestOrderCount} changeSection={changeSection} />}
              {section === "products" && <ProductsSection products={data.products} />}
              {section === "orders" && <OrdersSection orders={data.recentOrders} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const DashboardSidebar = ({ section, changeSection, data }) => (
  <aside className="border-b border-white/10 bg-[#090e19] px-5 py-4 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
    <div className="flex items-center justify-between lg:block">
      <Link to="/" aria-label="Voltar à loja"><img src={assets.logo_branca} alt="Sublime Perfumes" className="w-32" /></Link>
      <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 lg:mt-5 lg:inline-block">Admin</span>
    </div>
    <nav className="mt-4 flex gap-2 overflow-x-auto lg:mt-10 lg:flex-col" aria-label="Navegação do painel">
      <SidebarButton active={section === "overview"} onClick={() => changeSection("overview")} icon={LayoutDashboard} label="Visão geral" />
      <SidebarButton active={section === "products"} onClick={() => changeSection("products")} icon={Boxes} label="Produtos" count={data?.summary.activeProducts} />
      <SidebarButton active={section === "orders"} onClick={() => changeSection("orders")} icon={ShoppingBag} label="Pedidos" count={data?.summary.totalOrders} />
      <Link to="/" className="inline-flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"><Store size={18} /> Loja</Link>
    </nav>
    <div className="mt-auto hidden rounded-2xl border border-white/5 bg-white/[0.025] p-4 text-xs leading-relaxed text-slate-500 lg:absolute lg:bottom-6 lg:left-5 lg:right-5 lg:block">
      Dados atualizados diretamente do catálogo e dos pedidos registrados no servidor.
    </div>
  </aside>
);

const SidebarButton = ({ active, onClick, icon: Icon, label, count }) => (
  <button onClick={onClick} className={`inline-flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${active ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
    <Icon size={18} /> <span className="flex-1">{label}</span>
    {count !== undefined && <span className={`rounded-full px-2 py-0.5 text-[10px] ${active ? "bg-black/10" : "bg-white/5"}`}>{count}</span>}
  </button>
);

const DashboardOverview = ({ data, highestOrderCount, changeSection }) => (
  <div className="space-y-7">
    <MetricGrid summary={data.summary} />

    <div className="grid gap-7 xl:grid-cols-[1.2fr_0.8fr]">
      <Panel title="Desempenho dos produtos" subtitle="Ranking por quantidade de pedidos">
        <div className="space-y-5">
          {data.products.slice(0, 5).map((product, index) => (
            <div key={product.id} className="grid grid-cols-[32px_44px_1fr_auto] items-center gap-3">
              <span className="text-sm font-semibold text-slate-500">{String(index + 1).padStart(2, "0")}</span>
              <img src={product.imageUrl} alt="" className="h-11 w-11 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-sm font-medium text-white">{product.name}</p>
                  <span className="text-xs text-slate-400">{product.orders} pedidos</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300" style={{ width: `${Math.max((product.orders / highestOrderCount) * 100, 4)}%` }} />
                </div>
              </div>
              <TrendingUp size={17} className="text-emerald-400" aria-hidden="true" />
            </div>
          ))}
        </div>
        <button onClick={() => changeSection("products")} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">Ver catálogo completo <ArrowUpRight size={15} /></button>
      </Panel>

      <Panel title="Pedidos recentes" subtitle="Últimas movimentações registradas">
        {data.recentOrders.length === 0 ? (
          <EmptyOrders />
        ) : (
          <div className="space-y-3">
            {data.recentOrders.slice(0, 5).map((order) => <OrderListItem key={order.id} order={order} />)}
          </div>
        )}
        {data.recentOrders.length > 0 && <button onClick={() => changeSection("orders")} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">Ver todos os pedidos <ArrowUpRight size={15} /></button>}
      </Panel>
    </div>

    <InventoryTable products={data.products.slice(0, 6)} />
  </div>
);

const ProductsSection = ({ products }) => {
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const filteredProducts = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("pt-BR");
    return products.filter((product) => {
      const matchesSearch = !normalized || `${product.name} ${product.categories.join(" ")}`.toLocaleLowerCase("pt-BR").includes(normalized);
      const matchesStock = stockFilter === "all"
        || (stockFilter === "available" && product.stock > 0)
        || (stockFilter === "critical" && product.criticalStock)
        || (stockFilter === "empty" && product.stock === 0);
      return matchesSearch && matchesStock;
    });
  }, [products, search, stockFilter]);

  return (
    <div className="space-y-7">
      <section className="grid gap-4 rounded-3xl border border-white/[0.07] bg-[#0d1321] p-5 md:grid-cols-[1fr_220px_auto]">
        <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4">
          <Search size={18} className="text-slate-500" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar produto ou categoria..." className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-600" />
        </label>
        <select value={stockFilter} onChange={(event) => setStockFilter(event.target.value)} aria-label="Filtrar estoque" className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm outline-none">
          <option value="all">Todos os estoques</option>
          <option value="available">Disponíveis</option>
          <option value="critical">Estoque crítico</option>
          <option value="empty">Esgotados</option>
        </select>
        <span className="inline-flex items-center justify-center rounded-2xl bg-amber-400/10 px-4 py-3 text-sm font-semibold text-amber-300">{filteredProducts.length} produtos</span>
      </section>
      <InventoryTable products={filteredProducts} title="Catálogo de produtos" subtitle="Preços, disponibilidade e desempenho do catálogo" />
    </div>
  );
};

const OrdersSection = ({ orders }) => {
  const [statusFilter, setStatusFilter] = useState("all");
  const statuses = [...new Set(orders.map((order) => order.status))];
  const filteredOrders = statusFilter === "all" ? orders : orders.filter((order) => order.status === statusFilter);

  return (
    <div className="space-y-7">
      <section className="flex flex-col gap-4 rounded-3xl border border-white/[0.07] bg-[#0d1321] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-white">Histórico de pedidos</h2>
          <p className="mt-1 text-sm text-slate-500">{orders.length} movimentações registradas no servidor</p>
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filtrar pedidos por status" className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm outline-none">
          <option value="all">Todos os status</option>
          {statuses.map((status) => <option key={status}>{status}</option>)}
        </select>
      </section>

      <Panel title="Pedidos" subtitle="Valores confirmados e itens registrados">
        {filteredOrders.length === 0 ? <EmptyOrders /> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                <tr><th className="pb-4 font-medium">Pedido</th><th className="pb-4 font-medium">Data</th><th className="pb-4 font-medium">Itens</th><th className="pb-4 font-medium">Status</th><th className="pb-4 text-right font-medium">Total</th></tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="text-sm">
                    <td className="py-4 font-semibold text-white">{order.orderNumber}</td>
                    <td className="py-4 text-slate-400">{dateFormatter.format(new Date(order.createdAt))}</td>
                    <td className="py-4 text-slate-300">{order.itemCount}</td>
                    <td className="py-4"><StatusBadge status={order.status} /></td>
                    <td className="py-4 text-right font-semibold text-amber-300">{formatCurrency(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
};

const OrderListItem = ({ order }) => (
  <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.025] p-3.5">
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400"><ReceiptText size={18} /></span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{order.orderNumber}</p>
        <p className="mt-0.5 text-xs text-slate-500">{dateFormatter.format(new Date(order.createdAt))} · {order.itemCount} {order.itemCount === 1 ? "item" : "itens"}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-semibold text-amber-300">{formatCurrency(order.total)}</p>
      <StatusBadge status={order.status} />
    </div>
  </div>
);

const MetricGrid = ({ summary }) => {
  const metrics = [
    { label: "Faturamento", value: formatCurrency(summary.revenue), hint: `${summary.totalOrders} pedidos registrados`, icon: CircleDollarSign, tone: "emerald" },
    { label: "Pedidos", value: summary.totalOrders, hint: `Ticket médio ${formatCurrency(summary.averageTicket)}`, icon: ShoppingBag, tone: "amber" },
    { label: "Produtos ativos", value: summary.activeProducts, hint: `${summary.unitsInStock} unidades em estoque`, icon: PackageCheck, tone: "blue" },
    { label: "Estoque crítico", value: summary.criticalStockProducts, hint: summary.criticalStockProducts ? "Requer atenção" : "Estoque saudável", icon: AlertTriangle, tone: "rose" },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicadores principais">
      {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
    </section>
  );
};

const tones = {
  emerald: "bg-emerald-400/10 text-emerald-400",
  amber: "bg-amber-400/10 text-amber-400",
  blue: "bg-sky-400/10 text-sky-400",
  rose: "bg-rose-400/10 text-rose-400",
};

const MetricCard = ({ label, value, hint, icon: Icon, tone }) => (
  <article className="rounded-3xl border border-white/[0.07] bg-[#0d1321] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.2)]">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
      </div>
      <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tones[tone]}`}><Icon size={21} aria-hidden="true" /></span>
    </div>
    <p className="mt-4 text-xs text-slate-500">{hint}</p>
  </article>
);

const Panel = ({ title, subtitle, children }) => (
  <section className="rounded-3xl border border-white/[0.07] bg-[#0d1321] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.2)] md:p-6">
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
    </div>
    {children}
  </section>
);

const InventoryTable = ({ products, title = "Visão do estoque", subtitle = "Produtos, disponibilidade e desempenho" }) => (
  <Panel title={title} subtitle={subtitle}>
    {products.length === 0 ? (
      <div className="grid min-h-52 place-items-center rounded-2xl border border-dashed border-white/10 text-center text-sm text-slate-500">Nenhum produto corresponde aos filtros.</div>
    ) : (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
          <tr>
            <th className="pb-4 font-medium">Produto</th>
            <th className="pb-4 font-medium">Categoria</th>
            <th className="pb-4 font-medium">Preço inicial</th>
            <th className="pb-4 font-medium">Estoque</th>
            <th className="pb-4 font-medium">Pedidos</th>
            <th className="pb-4 text-right font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {products.map((product) => (
            <tr key={product.id} className="text-sm">
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <img src={product.imageUrl} alt="" loading="lazy" className="h-11 w-11 rounded-xl object-cover" />
                  <span className="font-medium text-white">{product.name}</span>
                </div>
              </td>
              <td className="py-4 text-slate-400">{product.categories.join(", ")}</td>
              <td className="py-4 text-slate-300">{formatCurrency(product.minimumPrice)}</td>
              <td className="py-4"><span className={product.criticalStock ? "text-rose-400" : "text-slate-300"}>{product.stock} un.</span></td>
              <td className="py-4 text-slate-300">{product.orders}</td>
              <td className="py-4 text-right"><span className={`rounded-full px-3 py-1 text-xs font-medium ${product.active ? "bg-emerald-400/10 text-emerald-400" : "bg-slate-400/10 text-slate-400"}`}>{product.active ? "Ativo" : "Inativo"}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )}
  </Panel>
);

const StatusBadge = ({ status }) => (
  <span className="mt-1 inline-block rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">{status}</span>
);

const EmptyOrders = () => (
  <div className="grid min-h-64 place-items-center rounded-2xl border border-dashed border-white/10 text-center">
    <div><ReceiptText className="mx-auto text-slate-600" size={32} /><p className="mt-3 text-sm text-slate-400">Nenhum pedido registrado</p></div>
  </div>
);

const DashboardLoading = () => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" role="status" aria-label="Carregando dashboard">
    {[1, 2, 3, 4].map((item) => <div key={item} className="h-36 animate-pulse rounded-3xl border border-white/5 bg-white/5" />)}
  </div>
);

const DashboardError = ({ message, retry }) => (
  <div className="rounded-3xl border border-rose-400/20 bg-rose-400/5 p-10 text-center" role="alert">
    <AlertTriangle className="mx-auto text-rose-400" size={36} />
    <p className="mt-4 text-slate-300">{message}</p>
    <button onClick={retry} className="mt-5 rounded-xl bg-amber-400 px-5 py-2.5 font-semibold text-slate-950">Tentar novamente</button>
  </div>
);

export default Dashboard;
