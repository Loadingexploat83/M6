import { notFound } from 'next/navigation';
import { getCatBySlug } from '@/lib/db';

export default async function CatDetailPage({ params }) {
  const { slug } = await params;

  // Ruta de prueba para disparar error.jsx en la defensa
  if (slug === 'error-test') {
    throw new Error('¡Oh no! Un gato pisó los cables del servidor.');
  }

  const cat = await getCatBySlug(slug);

  if (!cat) {
    notFound();
  }

  return (
    <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="aspect-square rounded-xl overflow-hidden bg-stone-100">
        <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
      </div>
      <div className="space-y-4">
        <span className="text-xs font-mono text-stone-400">ID: {cat.slug}</span>
        <h1 className="text-3xl font-extrabold text-stone-900">{cat.name}</h1>
        <p className="text-stone-600 leading-relaxed">{cat.bio}</p>
        <p className="text-xs text-stone-400 pt-4 border-t">
          Publicado el {new Date(cat.createdAt).toLocaleDateString('es-ES')}
        </p>
      </div>
    </article>
  );
}
