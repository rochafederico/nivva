// Spec 007, T02: la ventana "Mis monedas", que se abre desde el menú de usuario (ver flujo.md).
import '../../../shared/components/UiModal.js';
import { guardarMonedas, monedasActuales, monedasEnUso } from '../monedasRepository.js';
import { filaMoneda } from './misMonedasFila.js';

const GUARDADO = 'Listo, guardamos tus monedas.';
const ERROR = 'No pudimos guardar tus monedas. Intentá de nuevo.';
let instancia = null;

export class MisMonedas extends HTMLElement {
    connectedCallback() {
        if (this._ui) return;
        this.innerHTML = '<ui-modal id="mis-monedas-modal"></ui-modal>';
        this._ui = this.querySelector('ui-modal');
        this._ui.setTitle('Mis monedas');
        this._ui._focusFirst = () => {}; // el foco va al título (criterio 1)
        const pie = document.createElement('div');
        pie.className = 'd-flex flex-wrap gap-2 justify-content-end';
        pie.innerHTML = `
            <button type="button" class="btn btn-primary" data-guardar>Guardar</button>
            <button type="button" class="btn btn-outline-secondary" data-cancelar>Cancelar</button>`;
        pie.querySelector('[data-guardar]').addEventListener('click', () => this.guardar());
        pie.querySelector('[data-cancelar]').addEventListener('click', () => this._ui.close());
        this._ui.addFooter(pie);
        this._ui._bodyEl.addEventListener('change', (e) => this._cambiar(e));
        this._ui._bodyEl.addEventListener('click', (e) => {
            if (e.target.getAttribute('aria-disabled') === 'true') e.preventDefault();
            else if (e.target.dataset.principal) this._cambiar(e);
        });
    }

    /** Muestra lo guardado (criterio 3). Al cerrar, el foco vuelve a `opener` (criterios 11 y 14). */
    async abrir(opener) {
        const { lista, principal } = monedasActuales();
        this._principal = principal;
        this._enUso = await monedasEnUso();
        this._lista = lista.map((m) => ({ ...m, elegida: m.elegida || this._enUso.has(m.id) }));
        this.render();
        this._ui.returnFocusTo(opener);
        await this._ui.open();
        const titulo = this._ui._titleEl;
        titulo.tabIndex = -1;
        titulo.focus();
    }

    /** Criterio 11 y escenario de error. */
    async guardar() {
        try {
            await guardarMonedas({ lista: this._lista, principal: this._principal });
        } catch {
            this._ui._bodyEl.querySelector('[data-error]').hidden = false;
            return;
        }
        window.dispatchEvent(new CustomEvent('app:notify', { detail: { message: GUARDADO, type: 'success' } }));
        this._ui.close();
    }

    /** Criterios 4 y 5: marcar o desmarcar redibuja la fila; Hacer principal cambia la principal y deja ahí el foco. */
    _cambiar(e) {
        const id = e.target.dataset.principal || e.target.value;
        if (e.target.dataset.principal) this._principal = id;
        else this._lista = this._lista.map((m) => (m.id === id ? { ...m, elegida: e.target.checked } : m));
        this.render();
        [...this._ui._bodyEl.querySelectorAll('input')].find((c) => c.value === id)?.focus();
    }

    render() {
        const fila = (m) => filaMoneda(m, { enUso: this._enUso.has(m.id), principal: m.id === this._principal });
        this._ui._bodyEl.innerHTML = `
            <fieldset>
                <legend class="fs-6 text-body-secondary mb-3">Elegí con qué monedas cargás tus montos.</legend>
                <div class="list-group">${this._lista.map(fila).join('')}</div>
            </fieldset>
            <p class="text-danger mt-3 mb-0" role="alert" data-error hidden>${ERROR}</p>`;
    }
}

customElements.define('mis-monedas', MisMonedas);

export function abrirMisMonedas(opener) {
    if (!instancia?.isConnected) {
        instancia = document.body.appendChild(document.createElement('mis-monedas'));
    }
    return instancia.abrir(opener);
}
