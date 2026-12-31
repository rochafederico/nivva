// src/features/ingresos/components/IngresoList.js
// Web Component <ingreso-list>: ingresos del mes seleccionado con el diseño de fila compartido (ListRow).
// Se actualiza al cambiar de mes, al agregar o editar un ingreso o al importar datos.
import { createIngresoRow } from './IngresoRow.js';
import { conectarIngresos } from './ingresoAcciones.js';
import { getSelectedMonth } from '../../../shared/MonthFilter.js';
import { listIngresos } from '../ingresoRepository.js';

export const INGRESOS_EMPTY_TEXT = 'No tenés ingresos registrados para este período.';
const RELOAD_EVENTS = ['ui:month', 'ingreso:added', 'data-imported'];

export { createIngresoRow };

export class IngresoList extends HTMLElement {
    connectedCallback() {
        this.classList.add('d-block');
        this.innerHTML = `
            <div class="ingreso-list-tabla"> <!-- sin table-responsive: recorta el menú ⋮ -->
                <table class="table table-hover table-striped mb-0">
                    <tbody></tbody>
                </table>
            </div>
        `;
        this._onReload = () => this.load();
        RELOAD_EVENTS.forEach(type => window.addEventListener(type, this._onReload));
        this._desconectar = conectarIngresos(this, () => this.load());
        this.load();
    }

    disconnectedCallback() {
        RELOAD_EVENTS.forEach(type => window.removeEventListener(type, this._onReload));
        this._desconectar();
    }

    async load() {
        // Si llegan dos cargas seguidas (p. ej. navegación rápida de meses) solo vale la última.
        const requestId = (this._requestId = (this._requestId || 0) + 1);
        const ingresos = await listIngresos({ mes: getSelectedMonth() });
        if (requestId !== this._requestId || !this.isConnected) return;
        this.render(ingresos);
    }

    render(ingresos = []) {
        const tbody = this.querySelector('tbody');
        if (!tbody) return;
        if (ingresos.length === 0) {
            const tr = document.createElement('tr');
            const td = document.createElement('td');
            td.colSpan = 2;
            td.className = 'text-muted text-center py-4';
            td.textContent = INGRESOS_EMPTY_TEXT;
            tr.appendChild(td);
            tbody.replaceChildren(tr);
            return;
        }
        const ordenados = [...ingresos].sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
        tbody.replaceChildren(...ordenados.map(createIngresoRow));
    }
}

customElements.define('ingreso-list', IngresoList);
