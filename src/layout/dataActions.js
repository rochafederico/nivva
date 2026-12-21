// Shared data action helpers — used by the user menu (AppHeader) and the settings modal
import '../features/import-export/components/ExportDataModal.js';
import '../features/import-export/components/ImportDataModal.js';
import { openSettingsDataModal } from './SettingsDataModal.js';
import { resultadoBorrado } from './resultadoBorrado.js';

let _exportModal = null;
let _importModal = null;

export function openExportModal(returnFocus) {
  if (!_exportModal) {
    _exportModal = document.createElement('export-data-modal');
    document.body.appendChild(_exportModal);
  }
  _exportModal.open(returnFocus);
}

export function openImportModal(returnFocus) {
  if (!_importModal) {
    _importModal = document.createElement('import-data-modal');
    document.body.appendChild(_importModal);
  }
  _importModal.open(returnFocus);
}

export function openSettingsModal(returnFocus) {
  openSettingsDataModal({
    returnFocus,
    onExport: (opener) => openExportModal(opener),
    onImport: (opener) => openImportModal(opener),
    onDelete: () => deleteAllData(),
  });
}

function reloadHomeAfterDelete() {
  window.setTimeout(() => {
    if (window.location.pathname === '/') {
      window.location.reload();
      return;
    }
    window.location.assign('/');
  }, 700);
}

export async function deleteAllData() {
  const confirmed = confirm('Vas a eliminar todos tus egresos e ingresos. Esta acción no se puede deshacer. ¿Continuás?');
  if (!confirmed) return;

  let stores;
  try {
    const { listDeudas, deleteDeudas } = await import('../features/deudas/deudaRepository.js');
    const { getAll, deleteAllIngresos } = await import('../features/ingresos/ingresoRepository.js');
    const { getAll: getGastos, deleteAllGastos } = await import('../features/gastos/gastoRepository.js');
    const refi = await import('../features/refinanciar/refinanciarRepository.js'); // también los huérfanos (#318)
    const monedas = await import('../features/monedas/monedasRepository.js');
    stores = [
      { name: 'Egresos', list: async () => [...await listDeudas(), ...await getGastos(), ...await refi.listRefinanciados(), ...await refi.listRefinanciaciones()], del: () => Promise.all([deleteDeudas(), deleteAllGastos(), refi.deleteAllRefinanciados(), refi.deleteAllRefinanciaciones()]) },
      { name: 'Ingresos', list: getAll, del: deleteAllIngresos },
      // Spec 007, criterio 17: las monedas vuelven a como al abrir Nivva por primera vez.
      // Sin guardar se reinician igual (Dólares pudo quedar elegida por los datos), pero no se nombran.
      { name: 'Monedas', list: async () => (monedas.monedasActuales().guardada ? [1] : monedas.borrarMonedas().then(() => [])), del: monedas.borrarMonedas },
    ];
  } catch (error) {
    console.error('Error al cargar módulos de datos:', error);
    window.dispatchEvent(new CustomEvent('app:notify', { detail: { message: '❌ No pudimos cargar tus datos. Intentá de nuevo.', type: 'danger' } }));
    return;
  }

  const results = await Promise.allSettled(stores.map(async (store) => {
    const items = await store.list();
    if (!items.length) return { name: store.name, status: 'empty' };
    await store.del();
    return { name: store.name, status: 'deleted' };
  }));

  window.dispatchEvent(new CustomEvent('ui:refresh'));

  const { message, type, recargar } = resultadoBorrado(results, stores);
  window.dispatchEvent(new CustomEvent('app:notify', { detail: { message, type } }));
  if (recargar) reloadHomeAfterDelete();
}
