// El mensaje después de "Eliminar todo": qué se borró, qué estaba vacío y qué falló.

/** @param {PromiseSettledResult<{name: string, status: string}>[]} results @param {{name: string}[]} stores */
export function resultadoBorrado(results, stores) {
  const con = (estado) => results
    .filter((r) => r.status === 'fulfilled' && r.value.status === estado)
    .map((r) => r.value.name);
  const deleted = con('deleted');
  const empty = con('empty').filter((name) => name !== 'Monedas'); // sin guardar no se nombran (spec 007, 17)
  const failed = results.map((r, i) => (r.status === 'rejected' ? stores[i].name : null)).filter(Boolean);

  if (deleted.length === 0 && failed.length === 0) {
    return { message: '⚠️ No había datos para borrar.', type: 'warning', recargar: true };
  }
  const parts = [];
  if (deleted.length) parts.push(`✅ Eliminado: ${deleted.join(', ')}.`);
  if (empty.length) parts.push(`ℹ️ Sin registros: ${empty.join(', ')}.`);
  if (failed.length) parts.push(`❌ Error al eliminar: ${failed.join(', ')}.`);
  return { message: parts.join(' '), type: failed.length ? 'warning' : 'success', recargar: failed.length === 0 };
}
