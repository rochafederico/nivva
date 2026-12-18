// Spec 007, T02: la ventana "Mis monedas", que se abre desde el menú de usuario (ver flujo.md).
import '../../../shared/components/UiModal.js';
import { guardarMonedas, monedasActuales, monedasEnUso } from '../monedasRepository.js';
import { filaMoneda } from './misMonedasFila.js';
import { camposMoneda } from './monedaCampos.js';
import { cuerpoMisMonedas, enfocarTitulo, pieMisMonedas, prepararVentana } from './misMonedasPlantilla.js';
import { salidaMisMonedas } from './misMonedasSalir.js';

const GUARDADO = 'Listo, guardamos tus monedas.';
let instancia = null;

export class MisMonedas extends HTMLElement {
    connectedCallback() {
        if (this._ui) return;
        this.innerHTML = '<ui-modal id="mis-monedas-modal"></ui-modal>';
        this._ui = this.querySelector('ui-modal');
        prepararVentana(this._ui);
        const pie = pieMisMonedas();
        pie.querySelector('[data-guardar]').addEventListener('click', () => this.guardar());
        this._ui.addFooter(pie);
        this._salida = salidaMisMonedas(this._ui, () => !monedasActuales().guardada && !this._enUso.size);
        pie.querySelector('[data-cancelar]').addEventListener('click', () => this._salida.salir());
        this._ui._bodyEl.addEventListener('change', (e) => this._cambiar(e));
        this._ui._bodyEl.addEventListener('click', (e) => {
            if (e.target.getAttribute('aria-disabled') === 'true') e.preventDefault();
            else if (e.target.dataset.principal) this._cambiar(e);
            else if ('agregar' in e.target.dataset) this._zona({});
            else if (e.target.dataset.cambiar) this._zona(this._lista.find((m) => m.id === e.target.dataset.cambiar));
        });
    }

    /** Muestra lo guardado (criterio 3). Al cerrar, el foco vuelve a `opener` (criterios 11 y 14). */
    async abrir(opener) {
        const { lista, principal } = monedasActuales();
        this._principal = principal;
        this._enUso = await monedasEnUso();
        this._lista = lista.map((m) => ({ ...m, elegida: m.elegida || this._enUso.has(m.id) }));
        this._ui._bodyEl.innerHTML = cuerpoMisMonedas();
        this.render();
        this._zona();
        this._salida.reiniciar();
        this._ui.returnFocusTo(opener);
        await this._ui.open();
        enfocarTitulo(this._ui);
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
        this.render(id);
    }

    /** Criterios 7 a 10: sin moneda, el botón Agregar moneda; con una, sus campos (vacíos para agregar). */
    _zona(moneda) {
        const zona = this._ui._bodyEl.querySelector('[data-zona]');
        zona.innerHTML = '<button type="button" class="btn btn-outline-secondary" data-agregar>Agregar moneda</button>';
        if (!moneda) return;
        const onCancelar = () => { this._zona(); zona.querySelector('button').focus(); };
        zona.replaceChildren(camposMoneda({ moneda, lista: this._lista, onListo: (datos) => this._listo(moneda, datos), onCancelar }));
        zona.querySelector('input').focus();
    }

    _listo(moneda, datos) {
        const id = moneda.id || `propia-${crypto.randomUUID()}`;
        this._lista = moneda.id ? this._lista.map((m) => (m.id === id ? { ...m, ...datos } : m))
            : [...this._lista, { id, ...datos, elegida: true }];
        this._zona();
        this.render(id);
    }

    /** Dibuja la lista y, si se indica, deja el foco en la casilla de esa moneda. */
    render(foco) {
        const fila = (m) => filaMoneda(m, { enUso: this._enUso.has(m.id), principal: m.id === this._principal });
        this._ui._bodyEl.querySelector('[data-lista]').innerHTML = this._lista.map(fila).join('');
        [...this._ui._bodyEl.querySelectorAll('[data-lista] input')].find((c) => c.value === foco)?.focus();
    }
}

customElements.define('mis-monedas', MisMonedas);

export function abrirMisMonedas(opener) {
    if (!instancia?.isConnected) {
        instancia = document.body.appendChild(document.createElement('mis-monedas'));
    }
    return instancia.abrir(opener);
}
