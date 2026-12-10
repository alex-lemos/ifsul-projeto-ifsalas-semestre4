const tiposImagemPermitidos = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function tipoImagemPermitido(arquivo) {
  return tiposImagemPermitidos.has(arquivo?.type);
}
