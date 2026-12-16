'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CatForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState(''); // Aquí guardaremos la imagen en Base64
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Convierte el archivo seleccionado a Data URL (Base64)
  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Límite de 2MB para no saturar la memoria ni el body de Next.js
    if (file.size > 2 * 1024 * 1024) {
      setError('La imagen pesa más de 2MB. Elige una más ligera.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result); // Ejemplo: "data:image/jpeg;base64,/9j/4AAQ..."
      setError(null);
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!imageUrl) {
      setError('Selecciona una foto primero.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/cats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, imageUrl, bio }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo subir el gatito');

      setName('');
      setImageUrl('');
      setBio('');
      e.target.reset(); // Limpia el input de tipo file
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-zinc-100">
      {error && (
        <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-sm rounded-lg">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">
            Nombre de la entidad *
          </label>
          <input
            type="text"
            required
            placeholder="Ej: Bigotes"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">
            Foto del gatete *
          </label>
          <input
            type="file"
            accept="image/*"
            required
            onChange={handleFileChange}
            className="w-full bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-lg px-3 py-1.5 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-zinc-950 hover:file:bg-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Vista previa opcional */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Vista previa"
          className="h-24 w-24 object-cover rounded-lg border border-zinc-700"
        />
      )}

      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-1">
          Biografía corta
        </label>
        <input
          type="text"
          placeholder="Su actividad favorita..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition cursor-pointer"
      >
        {loading ? 'Subiendo...' : 'Publicar gatete 🐾'}
      </button>
    </form>
  );
}
