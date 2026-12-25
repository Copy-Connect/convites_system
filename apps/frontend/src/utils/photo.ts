const MAX_SIDE = 1080;

/** Lê a foto e reduz para um tamanho leve, para o convite abrir rápido no celular. */
export async function readPhoto(file: File): Promise<string> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    throw new Error('Use uma foto PNG, JPG ou WEBP.');
  }

  const bitmap = await createImageBitmap(file).catch(() => null);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!bitmap || !context) {
    throw new Error('Não foi possível abrir esta foto. Tente outra.');
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // PNG e WEBP podem ter fundo transparente, que o JPEG perderia.
  return canvas.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp', 0.86);
}
