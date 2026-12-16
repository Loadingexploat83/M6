const initialCats = [
  {
    slug: 'pelusa-el-destructor',
    name: 'Pelusa',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80',
    bio: 'Especialista en tirar vasos de la mesa a las 3 AM.',
    createdAt: new Date().toISOString(),
  },
  {
    slug: 'croqueta-siesta',
    name: 'Croqueta',
    imageUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&q=80',
    bio: 'Duerme 22 horas al día y las otras 2 pide comida.',
    createdAt: new Date().toISOString(),
  },
];

// Compartimos el array en globalThis para que el Route Handler (/api/cats)
// y los Server Components (page.jsx) lean y escriban en la misma lista
if (!globalThis.catsStore) {
  globalThis.catsStore = [...initialCats];
}

const catsStore = globalThis.catsStore;


export function generateSlug(name) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${base || 'michi'}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function getAllCats() {
  return [...catsStore].reverse();
}

export async function getCatBySlug(slug) {
  return catsStore.find((cat) => cat.slug === slug);
}

export async function createCat({ name, imageUrl, bio }) {
  if (!name || !name.trim() || !imageUrl || !imageUrl.trim()) {
    throw new Error('El nombre y la URL de la imagen son obligatorios.');
  }

  try {
    new URL(imageUrl);
  } catch {
    throw new Error('La URL de la imagen no es válida.');
  }

  const newCat = {
    slug: generateSlug(name),
    name: name.trim(),
    imageUrl: imageUrl.trim(),
    bio: bio && bio.trim() ? bio.trim() : 'Un michi misterioso.',
    createdAt: new Date().toISOString(),
  };

  catsStore.push(newCat);
  return newCat;
}
