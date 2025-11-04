import { NextResponse } from 'next/server';

// ✅ "Instrução" 📜 de "ACHAR" 🔎 (GET) Arrumada (Com o "checador" 🧐!)
export async function GET(request: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const response = await fetch(`${ process.env.NEXT_PUBLIC_API_URL }/api/produtos/${ params.id }`,{ method: 'GET' });

    // ✅ "Instrução" 📜 de "checar" 🧐 (O "checador" 🧐 que "sumiu" 💨!)
    if (!response.ok) {
      return NextResponse.json({ message: 'Produto não encontrado na API principal' }, { status: 404 });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    return NextResponse.json({ message: 'Erro ao buscar produto' }, { status: 500 });
  }
}

// ✅ "Instrução" 📜 de "JOGAR FORA" 🗑️ (DELETE) (Já estava boa!)
export async function DELETE(request: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    const response = await fetch(`${ process.env.NEXT_PUBLIC_API_URL }/api/produtos/${ params.id }`, { method: 'DELETE' });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json({ message: text || 'Erro ao excluir' }, { status: response.status });
    }

    return NextResponse.json({ message: 'Produto excluído' }, { status: 200 });
  } catch (error: unknown) {
    console.error('Erro ao excluir produto:', error);
    return NextResponse.json({ message: 'Erro interno' }, { status: 500 });
  }
}

// ✅ "Instrução" 📜 de "SALVAR" 🩹 (PUT) (O seu "ensino" 👨‍🏫 novo! 👍)
export async function PUT(request: Request, props: { params: Promise<{ id: string }> }) {
 const params = await props.params;
 const produtoParaSalvar = await request.json(); // 1. O "Guarda" 👮 pega o "brinquedo" 🧸 arrumado!

 try {
    // 2. O "Guarda" 👮 "liga" 📞 para a "Fábrica" 🏭!
   const response = await fetch(`${ process.env.NEXT_PUBLIC_API_URL }/api/produtos/${ params.id }`, { 
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produtoParaSalvar), 
    });

    // 3. O "Guarda" 👮 "checa" 🧐!
   if (!response.ok) {
     const text = await response.text();
     return NextResponse.json({ message: text || 'Erro ao salvar na fábrica' }, { status: response.status });
   }

    // 4. O "Guarda" 👮 "abre o presente" 🎁!
    const data = await response.json(); 
   return NextResponse.json(data);

 } catch (error: unknown) {
   console.error('Erro ao salvar produto:', error);
   return NextResponse.json({ message: 'Erro interno' }, { status: 500 });
 }
}

