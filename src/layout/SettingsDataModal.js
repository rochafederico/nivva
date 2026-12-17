import '../shared/components/UiModal.js';
import { settingsDataPlantilla } from './settingsDataPlantilla.js';

const SETTINGS_MODAL_TITLE = 'Configuración';
const MONEDAS_TITLE = 'Mis monedas';

let _settingsModal = null;

export class SettingsDataModal extends HTMLElement {
  constructor() {
    super();
    this._rendered = false;
    this._callbacks = { onExport: null, onImport: null, onDelete: null };
  }

  connectedCallback() {
    if (this._rendered) return;
    this._rendered = true;
    this.render();

    this._modal = this.querySelector('#settings-data-modal');
    this._exportBtn = this.querySelector('#settings-export');
    this._importBtn = this.querySelector('#settings-import');
    this._deleteBtn = this.querySelector('#settings-delete');
    this._monedasBtn = this.querySelector('#settings-monedas');
    this._monedas = this.querySelector('mis-monedas');
    this._configuracion = [...this._monedas.parentElement.children].filter((el) => el !== this._monedas);

    this._monedasBtn?.addEventListener('click', () => this._abrirMonedas());
    // Escape o la ✕ en "Mis monedas" vuelven a Configuración en vez de cerrar todo (criterio 14).
    this._modal._modalEl?.addEventListener('hide.bs.modal', (e) => {
      if (this._monedas.hidden) return;
      e.preventDefault();
      this._monedas.cancelar();
    });

    this._exportBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this._modal.close();
      this._callbacks.onExport?.(this._exportBtn);
    });

    this._importBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this._modal.close();
      this._callbacks.onImport?.(this._importBtn);
    });

    this._deleteBtn?.addEventListener('click', async (e) => {
      e.preventDefault();
      this._modal.close();
      await this._callbacks.onDelete?.(this._deleteBtn);
    });
  }

  open({ returnFocus, onExport, onImport, onDelete }) {
    this._callbacks.onExport = onExport;
    this._callbacks.onImport = onImport;
    this._callbacks.onDelete = onDelete;
    this._mostrar(false);
    this._modal.returnFocusTo(returnFocus);
    this._modal.open();
  }

  async _abrirMonedas() {
    await this._monedas.abrir({ onSalir: () => {
      this._mostrar(false);
      this._monedasBtn.focus();
    } });
    this._mostrar(true);
    const titulo = this._modal._titleEl;
    titulo.tabIndex = -1;
    titulo.focus();
  }

  /** Cambia el contenido entre Configuración y "Mis monedas" (ver flujo.md). */
  _mostrar(monedas) {
    this._configuracion.forEach((el) => { el.hidden = monedas; });
    this._monedas.hidden = !monedas;
    this._modal.setTitle(monedas ? MONEDAS_TITLE : SETTINGS_MODAL_TITLE);
  }

  render() {
    this.innerHTML = settingsDataPlantilla();
  }
}

customElements.define('settings-data-modal', SettingsDataModal);

export function openSettingsDataModal(options) {
  if (!_settingsModal?.isConnected) {
    _settingsModal = document.createElement('settings-data-modal');
    document.body.appendChild(_settingsModal);
  }
  _settingsModal.open(options);
}
