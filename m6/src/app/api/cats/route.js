import { NextResponse } from 'next/server';
import { createCat, getAllCats } from '@/lib/db';

export async function GET() {
  try {
    const cats = await getAllCats();
    return NextResponse.json(cats, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Error al obtener los gatetes' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, imageUrl, bio } = body;

    if (!name || !imageUrl) {
      return NextResponse.json(
        { error: 'Faltan campos obligatorios (name, imageUrl)' },
        { status: 400 }
      );
    }

    const created = await createCat({ name, imageUrl, bio: bio || '' });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
