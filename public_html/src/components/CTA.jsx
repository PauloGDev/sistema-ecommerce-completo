import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CtaFinal() {
  return (
    <section className="relative text-white">
      <div className="mx-auto max-w-5xl space-y-8 px-6 py-20 text-center">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Descubra novas fragrâncias
          <br />com a curadoria <span className="text-amber-400">Sublime</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} viewport={{ once: true }} className="mx-auto max-w-2xl text-lg text-gray-300">
          Conheca perfumes importados em volumes ideais para experimentar, variar e encontrar sua nova assinatura.
        </motion.p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/produtos" className="rounded-full bg-amber-400 px-8 py-4 font-semibold text-black shadow-lg transition hover:scale-105">Ver produtos</Link>
          <Link to="/carrinho" className="rounded-full border border-gray-400 px-8 py-4 text-white transition hover:bg-white hover:text-black">Abrir carrinho</Link>
        </div>
        <p className="pt-3 text-sm text-gray-500">Fragrancias selecionadas • volumes para experimentar • entrega discreta</p>
      </div>
    </section>
  );
}
