import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const checkApiUrl = () => {
  if (!API_BASE_URL) {
    console.error('ERRO FATAL: A variável NEXT_PUBLIC_API_URL não foi carregada. Verifique o .env e reinicie o servidor Next.js.');
    return NextResponse.json({ message: 'URL da API não configurada no servidor' }, { status: 500 });
  }
  return null;
}

export async function GET() {
  const urlError = checkApiUrl();
  if (urlError) return urlError;

  try {
    const response = await fetch(`${API_BASE_URL}/api/produtos`);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: `Erro do Backend: ${response.statusText}` }));
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    return NextResponse.json({ message: 'Erro ao buscar produtos' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const urlError = checkApiUrl();
  if (urlError) return urlError;

  try {
    const body = await request.json();
    
    const response = await fetch(`${API_BASE_URL}/api/produtos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: `Erro do Backend: ${response.statusText}` }));
      console.error('Backend retornou um erro:', errorData);
      return NextResponse.json(errorData, { status: response.status });
    }
    
    if (response.status === 204) {
      return NextResponse.json({ message: "Produto criado com sucesso." }, { status: 204 });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    return NextResponse.json({ message: 'Erro ao criar produto' }, { status: 500 });
  }
}