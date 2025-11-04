// src/app/page.tsx
import { Produto } from '@/interfaces/product.interface';
import ProdutoCard from "./components/ProdutoCard";


// 1. Função que busca os dados
async function getProdutos(): Promise<Produto[]> {
  try {
    // Em um projeto real, a URL da API viria de uma variável de ambiente
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/produtos`, {
      cache: 'no-store' // Garante que os dados sejam sempre buscados do servidor (dinâmico)
    });

    if (!response.ok) {
      throw new Error('Falha ao buscar dados dos produtos da API.');
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return []; // Retorna um array vazio em caso de erro
  }
}

export default async function HomePage() {
  const produtos = await getProdutos();

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Nossos Produtos</h1>

      {produtos.length === 0 ? (
        <p className="text-center text-gray-500">Nenhum produto encontrado.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {produtos.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))}
        </div>
      )}
    </main>
  );
}