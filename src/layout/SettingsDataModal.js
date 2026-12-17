import '../shared/components/UiModal.js';
import { settingsDataPlantilla } from './settingsDataPlantilla.js';

const SETTINGS_MODAL_TITLE = 'Configuración';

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
    this._modal.setTitle(SETTINGS_MODAL_TITLE);
    this._modal.returnFocusTo(returnFocus);
    this._modal.open();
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
