// src/app/api/dashboard/login/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;
  
  // Exemplo simples: Aqui validamos credenciais fixas, mas no mundo real isso deve ser feito em um banco de dados ou serviço de autenticação
  if (email === 'admin@exemplo.com' && password === 'admin123') {
    // Retorna um token fictício
    return NextResponse.json({ token: 'fake-admin-token' });
  }
  
  return NextResponse.json({ message: 'Credenciais inválidas' }, { status: 401 });
}