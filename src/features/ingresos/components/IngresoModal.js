// src/components/IngresoModal.js
import '../../../shared/components/UiModal.js';
import './IngresoForm.js';
import { updateIngreso } from '../ingresoRepository.js';
import { getSelectedMonth } from '../../../shared/MonthFilter.js';
import { mesHablado } from '../../montos/utils/montoHablado.js';

export class IngresoModal extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.classList.add('d-block');
        this.render();
        this.ui = this.querySelector('ui-modal');
        this.form = this.querySelector('ingreso-form');
        this.form.addEventListener('ingreso:saved', (e) => this._handleEvent(e, 'ingreso:saved'));
        this.form.addEventListener('ingreso:enviar', (e) => this._guardar(e.detail));
        this.form.addEventListener('ingreso:cancel', () => this.ui.close());
        this.ui.addEventListener('ui-modal:cerrado', () => this._alCerrarse());
    }

    openCreate() {
        this.ui.setTitle('Agregar ingreso');
        this.form.reset();
        this._error?.classList.add('d-none');
        this.ui.open();
    }

    openEdit(ingreso, opener) {
        this.ui.setTitle('Editar ingreso');
        this.ui.returnFocusTo(opener);
        this.form.reset(ingreso);
        this._error.classList.add('d-none');
        return this.ui.open();
    }

    close() {
        this.ui.close();
    }

    attachOpener(el) {
        this.ui.returnFocusTo(el);
    }

    async _guardar(ingreso) {
        if (this._guardando) return;
        this._guardando = true;
        try {
            await updateIngreso(ingreso);
            const mes = ingreso.periodo === getSelectedMonth() ? '' : ` en ${mesHablado(ingreso.periodo)}`;
            this._alCerrar = { mensaje: `Ingreso actualizado${mes}.`, detail: { id: ingreso.id, ingreso, foco: mes ? 'agregar' : ingreso.id } };
            this.ui.close();
        } catch (err) {
            console.error('Error al guardar el ingreso', err);
            this._error.classList.remove('d-none');
            this._guardando = false;
        }
    }

    _alCerrarse() {
        this._guardando = false;
        if (!this._alCerrar) return;
        const { detail, mensaje } = this._alCerrar;
        this._alCerrar = null;
        window.dispatchEvent(new CustomEvent('ingreso:updated', { detail }));
        window.dispatchEvent(new CustomEvent('app:notify', { detail: { message: mensaje, type: 'success' } }));
    }

    _handleEvent(e, type) {
        this.close();
        this.dispatchEvent(new CustomEvent(type, { detail: e.detail, bubbles: true, composed: true }));
    }

    render() {
        this.innerHTML = `
            <ui-modal></ui-modal>
            <ingreso-form></ingreso-form>
        `;
        this._error = Object.assign(document.createElement('div'), { className: 'alert alert-danger py-2 d-none' });
        this._error.setAttribute('role', 'alert');
        this._error.textContent = 'No pudimos guardar el ingreso. Intentá de nuevo.';
        setTimeout(() => {
            const modal = this.querySelector('ui-modal');
            const form = this.querySelector('ingreso-form');
            if (modal && form) [this._error, form].forEach((el) => modal.appendChild(el));
        }, 0);
    }
}

customElements.define('ingreso-modal', IngresoModal);
