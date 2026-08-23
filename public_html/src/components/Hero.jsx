import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black">
      <div
  className="relative flex flex-col-reverse md:grid lg:grid-cols-2 grid-cols-1 items-center gap-12 px-6 bg-white overflow-hidden pt-24 md:h-[70vh]"
  style={{
    backgroundImage: `url(${assets.fundo_secaosobre})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay suave para contraste */}
  <div className="absolute inset-0 bg-black/60 md:bg-black/20 lg:bg-gradient-to-r from-black/50 via-black/60 to-black/70" />

  {/* Imagem produto encostada embaixo */}
  <motion.img
    src={assets.secaosobre}
    alt="Perfumes Sublime"
    className="rounded-2xl object-contain w-full max-h-[500px] relative self-end"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  />

  {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 z-10"
          >
            <span className=" inline-block px-3 py-1 rounded-full text-sm font-semibold bg-amber-100 text-amber-700">
              SUBLIME
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl leading-tight text-white">
              Perfumes importados, originais e marcantes
            </h1>

            <p className="text-lg text-gray-300 max-w-xl">
              Fragrâncias de alto padrão selecionadas para traduzir sua personalidade.
              Qualidade, excelência e entrega discreta — descubra a sofisticação que cabe no seu dia a dia.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0">
              <Link
                to="/produtos"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full transition bg-amber-400 text-black hover:text-gray-400 hover:bg-gray-900"
              >
                Explorar catálogo
              </Link>

              <Link
                to="/carrinho"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gray-400 text-white hover:bg-white hover:text-black transition"
              >
                Abrir carrinho
              </Link>
            </div>

            <div className="mt-6 text-sm text-gray-400">
              <strong>Entrega</strong> • Discreta e rápida &nbsp; • &nbsp; <strong>Garantia</strong> • Produtos originais
            </div>
          </motion.div>
</div>
    </section>
  );
}
