import Link from 'next/link';
import CatForm from '@/components/CatForm';
import { getAllCats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const cats = await getAllCats();

  return (
    <div className="space-y-10">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
        <h1 className="text-2xl font-bold mb-2">Sube a tu michi</h1>
        <p className="text-stone-500 text-sm mb-6">
          Comparte la mejor foto de tu gato con la comunidad.
        </p>
        <CatForm />
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Muro de Michis ({cats.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cats.map((cat) => (
            <Link
              key={cat.slug}
              href={`/cats/${cat.slug}`}
              className="group bg-white rounded-xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md transition"
            >
              <div className="aspect-square overflow-hidden bg-stone-100">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-stone-800">{cat.name}</h3>
                <p className="text-stone-500 text-sm line-clamp-1">{cat.bio}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
