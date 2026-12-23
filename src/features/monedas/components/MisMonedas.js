// Spec 007, T02: la ventana "Mis monedas", que se abre desde el menú de usuario (ver flujo.md).
import '../../../shared/components/UiModal.js';
import { guardarMonedas, monedasActuales, monedasEnUso } from '../monedasRepository.js';
import { filaMoneda } from './misMonedasFila.js';
import { campoPrincipal } from './misMonedasPrincipal.js';
import { abrirVista, cabeceraDeLista } from './monedaVista.js';
import { cuerpoMisMonedas, enfocarTitulo, prepararVentana } from './misMonedasPlantilla.js';

let instancia = null;

export class MisMonedas extends HTMLElement {
    connectedCallback() {
        if (this._ui) return;
        this.innerHTML = '<ui-modal id="mis-monedas-modal"></ui-modal>';
        this._ui = this.querySelector('ui-modal');
        prepararVentana(this._ui);
        this._ui._bodyEl.addEventListener('change', (e) => this._cambiar(e));
        this._ui._bodyEl.addEventListener('click', (e) => {
            if (e.target.getAttribute('aria-disabled') === 'true') e.preventDefault();
            else if ('agregar' in e.target.dataset) this._vista({}, e.target);
            else if (e.target.dataset.cambiar) this._vista(this._lista.find((m) => m.id === e.target.dataset.cambiar), e.target);
        });
    }

    /** Muestra lo guardado (criterio 3). Se cierra con la ✕ o Escape y el foco vuelve a `opener` (criterio 13). */
    async abrir(opener) {
        const { lista, principal } = monedasActuales();
        this._principal = principal;
        this._enUso = await monedasEnUso();
        this._lista = lista.map((m) => ({ ...m, elegida: m.elegida || this._enUso.has(m.id) }));
        this._ui._bodyEl.innerHTML = cuerpoMisMonedas();
        cabeceraDeLista(this._ui);
        this.render();
        this._ui.returnFocusTo(opener);
        await this._ui.open();
        enfocarTitulo(this._ui);
    }

    /** Cada cambio se guarda al instante, en fila y sobre lo último guardado. Si falla, lo revierte, lo dice y devuelve false. */
    _guardar(cambio, foco) {
        this._pendientes = (this._pendientes || 0) + 1;
        this._cola = (this._cola || Promise.resolve()).then(async () => {
            const { lista = this._lista, principal = this._principal } = cambio();
            const error = this._ui._bodyEl.querySelector('[data-error]');
            try {
                await guardarMonedas({ lista, principal });
                [this._lista, this._principal, error.hidden] = [lista, principal, true];
            } catch {
                error.hidden = false;
            }
            if (--this._pendientes === 0 || !error.hidden) this.render(foco);
            return error.hidden;
        });
        return this._cola;
    }

    /** Criterios 4 y 5: activar o desactivar, o elegir la principal, guarda y deja el foco donde estaba. */
    _cambiar(e) {
        const id = e.target.value;
        if ('monedaPrincipal' in e.target.dataset) return this._guardar(() => ({ principal: id }), 'principal');
        const elegida = e.target.checked;
        return this._guardar(() => ({ lista: this._lista.map((m) => (m.id === id ? { ...m, elegida } : m)) }), id);
    }

    /** Criterios 7 a 11: la vista Nueva moneda (`moneda` vacía) o Editar moneda; al salir, el foco vuelve a `boton`. */
    _vista(moneda, boton) {
        const onGuardar = (datos, cerrar) => this._listo(moneda, datos, cerrar);
        abrirVista(this._ui, { moneda, lista: this._lista, enUso: this._enUso.has(moneda.id), onGuardar, onSalir: () => boton.focus() });
    }

    /** Criterios 8 y 9: guarda, vuelve a la lista con el foco en la moneda y lo anuncia sin moverlo. */
    async _listo(moneda, datos, cerrar) {
        const id = moneda.id || `propia-${crypto.randomUUID()}`;
        const cambio = () => ({ lista: moneda.id ? this._lista.map((m) => (m.id === id ? { ...m, ...datos } : m))
            : [...this._lista, { id, ...datos, elegida: true }] });
        if (!(await this._guardar(cambio))) return;
        cerrar();
        this.render(moneda.id ? `editar:${id}` : id);
        const anuncio = `${moneda.id ? 'Guardamos' : 'Agregamos'} ${datos.nombre}.`;
        this._ui._bodyEl.querySelector('[data-anuncio]').textContent = anuncio;
    }

    /** Dibuja la principal y la lista. `foco`: 'principal', `editar:<id>` o el id de una moneda para su interruptor. */
    render(foco) {
        const fila = (m) => filaMoneda(m, { enUso: this._enUso.has(m.id), principal: m.id === this._principal });
        const cuerpo = this._ui._bodyEl;
        cuerpo.querySelector('[data-principal]').innerHTML = campoPrincipal(this._lista, this._principal);
        cuerpo.querySelector('[data-lista]').innerHTML = this._lista.map(fila).join('');
        if (foco === 'principal') cuerpo.querySelector('[data-moneda-principal]').focus();
        else if (foco?.startsWith('editar:')) cuerpo.querySelector(`[data-cambiar="${foco.slice(7)}"]`)?.focus();
        else [...cuerpo.querySelectorAll('[data-lista] input')].find((c) => c.value === foco)?.focus();
    }
}

customElements.define('mis-monedas', MisMonedas);

export function abrirMisMonedas(opener) {
    if (!instancia?.isConnected) instancia = document.body.appendChild(document.createElement('mis-monedas'));
    return instancia.abrir(opener);
}
