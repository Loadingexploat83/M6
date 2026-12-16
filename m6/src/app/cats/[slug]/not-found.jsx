import Link from 'next/link';

export default function CatNotFound() {
  return (
    <div className="text-center py-12 space-y-4">
      <p className="text-5xl">😿</p>
      <h2 className="text-2xl font-bold">Este gatete se ha escapado</h2>
      <p className="text-stone-500">No encontramos ningún gato con esa dirección.</p>
      <Link
        href="/"
        className="inline-block mt-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-medium"
      >
        Ver otros gatitos
      </Link>
    </div>
  );
}
