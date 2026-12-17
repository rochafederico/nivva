// Contenido de la ventana Configuración. "Mis monedas" (spec 007) lo reemplaza mientras está abierta.
import '../features/monedas/components/MisMonedas.js';

export function settingsDataPlantilla() {
  return `
      <ui-modal id="settings-data-modal">
        <p class="text-muted mb-3">Gestioná tus datos desde este espacio dedicado.</p>

        <div class="card mb-3">
          <div class="card-header">
            <h6 class="mb-0">Datos</h6>
          </div>
          <div class="list-group list-group-flush" role="group" aria-label="Acciones de datos">
            <button type="button" id="settings-monedas" class="list-group-item list-group-item-action d-flex align-items-center gap-2">
              <i class="bi bi-cash-coin" aria-hidden="true"></i>
              <span>Mis monedas</span>
            </button>
            <button type="button" id="settings-export" class="list-group-item list-group-item-action d-flex align-items-center gap-2">
              <i class="bi bi-upload" aria-hidden="true"></i>
              <span>Exportar datos</span>
            </button>
            <button type="button" id="settings-import" class="list-group-item list-group-item-action d-flex align-items-center gap-2">
              <i class="bi bi-download" aria-hidden="true"></i>
              <span>Importar datos</span>
            </button>
          </div>
        </div>

        <div class="card border-danger-subtle">
          <div class="card-header text-danger">
            <h6 id="settings-danger-zone-title" class="mb-0">Zona peligrosa</h6>
          </div>
          <div class="list-group list-group-flush" role="group" aria-labelledby="settings-danger-zone-title">
            <button type="button" id="settings-delete" class="list-group-item list-group-item-action list-group-item-danger d-flex align-items-center gap-2">
              <i class="bi bi-trash" aria-hidden="true"></i>
              <span>Eliminar todo</span>
            </button>
          </div>
        </div>
        <mis-monedas hidden></mis-monedas>
      </ui-modal>
    `;
}
