import Link from 'next/link';
import CatForm from '@/components/CatForm';
import { getAllCats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const cats = await getAllCats();

  return (
    <div className="space-y-10">
      {/* Caja oscura del formulario (antes era bg-white) */}
      <section className="bg-zinc-900/80 p-6 rounded-2xl shadow-lg border border-zinc-800">
        <h1 className="text-2xl font-bold text-zinc-100 mb-2">Sube a tu Stinker</h1>
        <p className="text-zinc-400 text-sm mb-6">
          Comparte a tu gatete para expandir su dominación mundial.
        </p>
        <CatForm />
      </section>

      <section>
        <h2 className="text-xl font-bold text-zinc-100 mb-4">
          Peenar Wall ({cats.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cats.map((cat) => (
            <Link
              key={cat.slug}
              href={`/cats/${cat.slug}`}
              className="group bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-amber-500/50 transition"
            >
              <div className="aspect-square overflow-hidden bg-zinc-800">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-zinc-100">{cat.name}</h3>
                <p className="text-zinc-400 text-sm line-clamp-1">{cat.bio}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
