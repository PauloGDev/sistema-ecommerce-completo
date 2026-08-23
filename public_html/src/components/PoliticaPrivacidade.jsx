import { Database, LockKeyhole, ShoppingBag } from "lucide-react";
import PageTitle from "../context/PageTitle";

const sections = [
  {
    icon: ShoppingBag,
    title: "Informações armazenadas no dispositivo",
    text: "Os itens adicionados ao carrinho são salvos no armazenamento local do navegador para que sua seleção permaneça disponível durante a navegação. Nenhum cookie de publicidade ou rastreamento é utilizado.",
  },
  {
    icon: Database,
    title: "Registro dos pedidos",
    text: "Ao finalizar, registramos somente os produtos, volumes, quantidades, valores e horário do pedido. Não solicitamos nome, CPF, endereço, telefone ou dados de pagamento neste fluxo.",
  },
  {
    icon: LockKeyhole,
    title: "Controle dos seus dados",
    text: "Você pode remover os itens do carrinho a qualquer momento ou limpar os dados locais pelas configurações do navegador. Os pedidos deste ambiente são armazenados apenas durante a execução do servidor local.",
  },
];

const PoliticaPrivacidade = () => (
  <div className="min-h-screen bg-gray-950 px-6 pb-24 pt-36 text-gray-200">
    <PageTitle title="Política de Privacidade" />
    <div className="mx-auto max-w-5xl">
      <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">Transparência</span>
      <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">Política de Privacidade</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-400">
        A Sublime foi desenvolvida para respeitar sua privacidade desde o início. Esta página descreve exatamente quais informações são utilizadas durante a experiência de compra.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {sections.map(({ icon: Icon, title, text }) => (
          <section key={title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <Icon className="text-amber-400" size={28} aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{text}</p>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-3xl border border-amber-400/20 bg-amber-400/5 p-7">
        <h2 className="text-xl font-semibold text-white">Compromisso de segurança</h2>
        <p className="mt-3 leading-relaxed text-gray-300">
          Os valores e o estoque são sempre conferidos pelo servidor no momento da finalização. Informações financeiras não são solicitadas nem armazenadas pela aplicação.
        </p>
      </section>
    </div>
  </div>
);

export default PoliticaPrivacidade;
