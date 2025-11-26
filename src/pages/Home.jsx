import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-8">
      <h1 className="text-3xl font-bold">Selecione uma Seção</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl">
        
        <Link
          to="/crypto"
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">Criptomoedas</h2>
          <p className="text-gray-600">Veja gráficos BTC, ETH e mais.</p>
        </Link>

        <Link
          to="/stocks"
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition"
        >
          <h2 className="text-xl font-semibold mb-2">Ações</h2>
          <p className="text-gray-600">
            Compare o desempenho de uma ou duas empresas.
          </p>
        </Link>

      </div>
    </div>
  );
}
