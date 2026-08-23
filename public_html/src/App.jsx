import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import NavBar from "./components/NavbBar";
import Footer from "./components/Footer";
import ScrollToTop from "./context/ScrollToTop";

const About = lazy(() => import("./pages/About"));
const Produtos = lazy(() => import("./pages/Produtos"));
const Carrinho = lazy(() => import("./pages/Carrinho"));
const ProdutoPage = lazy(() => import("./components/Produtos/ProdutoPage"));
const PoliticaPrivacidade = lazy(() => import("./components/PoliticaPrivacidade"));
const Error404 = lazy(() => import("./pages/Error404"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

const App = () => {
  const { pathname } = useLocation();
  const dashboardLayout = pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-gray-900 text-white">
      <ToastContainer theme="dark" position="bottom-right" />
      <ScrollToTop />
      <a href="#main-content" className="skip-link">Ir para o conteúdo</a>
      {!dashboardLayout && <NavBar />}
      <main id="main-content">
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-gray-300" role="status">Carregando página...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/produtos/:slug" element={<ProdutoPage />} />
            <Route path="/carrinho" element={<Carrinho />} />
            <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
        </Suspense>
      </main>
      {!dashboardLayout && <Footer />}
    </div>
  );
};

export default App;
