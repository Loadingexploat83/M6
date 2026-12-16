import { describe, it, expect } from 'vitest';
import { createCat, getCatBySlug, generateSlug } from './db';

describe('Lógica de gestión de gatitos (db.js)', () => {
  it('genera slugs limpios y únicos a partir de nombres con caracteres especiales', () => {
    const slug = generateSlug('  Señor Bigotes #1!!  ');
    expect(slug).toMatch(/^se-or-bigotes-1-\d{4}$/);
  });

  it('crea un gatito válido y permite recuperarlo por su slug', async () => {
    const created = await createCat({
      name: 'Nube',
      imageUrl: 'https://example.com/nube.jpg',
      bio: 'Muy esponjosa',
    });

    expect(created.name).toBe('Nube');
    const found = await getCatBySlug(created.slug);
    expect(found).toEqual(created);
  });

  it('asigna una biografía por defecto si se deja vacía', async () => {
    const created = await createCat({
      name: 'Sombra',
      imageUrl: 'https://example.com/sombra.jpg',
      bio: '   ',
    });

    expect(created.bio).toBe('Un michi misterioso.');
  });

  it('rechaza URLs inválidas o nombres vacíos (casos límite)', async () => {
    await expect(
      createCat({ name: '', imageUrl: 'https://example.com/cat.jpg', bio: '' })
    ).rejects.toThrow('obligatorios');

    await expect(
      createCat({ name: 'Michi', imageUrl: 'no-es-una-url', bio: '' })
    ).rejects.toThrow('no es válida');
  });
});
