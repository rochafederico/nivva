// Spec 007, T02: la ventana "Mis monedas", dentro de Configuración (ver flujo.md).
import { guardarMonedas, monedasActuales, monedasEnUso } from '../monedasRepository.js';
import { filaMoneda } from './misMonedasFila.js';

const GUARDADO = 'Listo, guardamos tus monedas.';
const ERROR = 'No pudimos guardar tus monedas. Intentá de nuevo.';

export class MisMonedas extends HTMLElement {
    /** Muestra lo guardado (criterio 3). `onSalir` vuelve a Configuración. */
    async abrir({ onSalir }) {
        this._onSalir = onSalir;
        const { lista, principal } = monedasActuales();
        this._lista = lista;
        this._principal = principal;
        const enUso = await monedasEnUso();
        this.render((m) => filaMoneda(m, { enUso: enUso.has(m.id), principal: m.id === principal }));
    }

    /** Criterio 14: sale sin guardar. */
    cancelar() {
        this._onSalir?.();
    }

    /** Criterio 11 y escenario de error. */
    async guardar() {
        const marcadas = new Set([...this.querySelectorAll('input:checked')].map((c) => c.value));
        const lista = this._lista.map((m) => ({ ...m, elegida: marcadas.has(m.id) }));
        try {
            await guardarMonedas({ lista, principal: this._principal });
        } catch {
            this.querySelector('[data-error]').hidden = false;
            return;
        }
        window.dispatchEvent(new CustomEvent('app:notify', { detail: { message: GUARDADO, type: 'success' } }));
        this._onSalir?.();
    }

    render(fila) {
        this.innerHTML = `
            <fieldset>
                <legend class="fs-6 text-body-secondary mb-3">Elegí con qué monedas cargás tus montos.</legend>
                <div class="list-group mb-3">${this._lista.map(fila).join('')}</div>
            </fieldset>
            <p class="text-danger" role="alert" data-error hidden>${ERROR}</p>
            <div class="d-flex flex-wrap gap-2 justify-content-end border-top pt-3">
                <button type="button" class="btn btn-primary" data-guardar>Guardar</button>
                <button type="button" class="btn btn-outline-secondary" data-cancelar>Cancelar</button>
            </div>`;
        this.querySelector('[data-guardar]').addEventListener('click', () => this.guardar());
        this.querySelector('[data-cancelar]').addEventListener('click', () => this.cancelar());
    }
}

customElements.define('mis-monedas', MisMonedas);
