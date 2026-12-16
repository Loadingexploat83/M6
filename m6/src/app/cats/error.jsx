'use client';

export default function CatsError({ error, reset }) {
  return (
    <div className="text-center py-12 space-y-4">
      <p className="text-5xl">🧶</p>
      <h2 className="text-xl font-bold text-red-600">Algo salió mal</h2>
      <p className="text-stone-600 text-sm">{error.message}</p>
      <button
        onClick={() => reset()}
        className="bg-stone-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-700"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
