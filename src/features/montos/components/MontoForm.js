// Formulario de un monto. Spec 007, criterio 12: la moneda ofrece las elegidas y viene sin elegir, salvo al editar.
import { opcionesMoneda } from '../../../shared/config/monedas.js';
import { ordenarCampos, ordenarEnLinea } from './montoCampos.js';
import '../../../shared/components/AppForm.js';
import { aplicarErroresDelMonto, MONTO_FORM_GENERAL_ERROR_MESSAGE } from './montoFormErrores.js';

export { MONTO_FORM_GENERAL_ERROR_MESSAGE };

// Nombres que anuncia el lector: empiezan con el texto visible (spec 002).
const nombresDeBotones = (numero) => (numero === 'nuevo'
    ? { listo: 'Listo, monto nuevo', cancelar: 'Cancelar monto nuevo' }
    : { listo: `Listo, monto ${numero}`, cancelar: `Cancelar cambios del monto ${numero}` });

export class MontoForm extends HTMLElement {
    constructor() {
        super();
        this._monto = {};
    }

    set monto(data) {
        this._monto = data || {};
        this.render();
    }
    get monto() {
        return this._monto;
    }

    get inline() {
        return this.hasAttribute('inline');
    }
    set inline(value) {
        if (value) {
            this.setAttribute('inline', '');
        } else {
            this.removeAttribute('inline');
        }
        this.render();
    }

    get compactErrors() {
        return this.hasAttribute('compact-errors');
    }
    set compactErrors(value) {
        if (value) {
            this.setAttribute('compact-errors', '');
        } else {
            this.removeAttribute('compact-errors');
        }
        this.render();
    }

    // Posición de la fila, o 'nuevo'; sin valor, los botones usan su texto visible. No redibuja: se perdería lo escrito.
    get numero() {
        return this._numero;
    }
    set numero(value) {
        this._numero = value;
        this._aplicarNombres(this.querySelector('app-form'));
    }

    connectedCallback() {
        this.classList.add('d-block');
        this.render();
        this.form = this.querySelector('app-form');
        if (this.form) {
            this.form.addEventListener('monto:submit', e => {
                this.dispatchEvent(new CustomEvent('monto:save', {
                    detail: e.detail,
                    bubbles: true,
                    composed: true
                }));
            });
            this.form.addEventListener('form:cancel', (e) => {
                e.stopPropagation();
                this.dispatchEvent(new CustomEvent('monto:cancel', { bubbles: true, composed: true }));
            });
        }
    }

    render() {
        this.innerHTML = '';
        const form = document.createElement('app-form');
        form.fields = [
            { name: 'monto', type: 'number', label: 'Monto', required: true, min: 0.01 },
            { name: 'moneda', type: 'select', label: 'Moneda', options: opcionesMoneda(this._monto?.moneda), required: true, placeholder: 'Seleccioná una moneda…' },
            { name: 'vencimiento', type: 'date', label: 'Vencimiento', required: true }
        ];
        form.initialValues = this._monto || {};
        form.submitText = 'Listo';
        form.cancelText = 'Cancelar';
        form.addEventListener('form:submit', e => {
            form.dispatchEvent(new CustomEvent('monto:submit', { detail: e.detail, bubbles: true, composed: true }));
        });
        if (this.compactErrors) {
            aplicarErroresDelMonto(form);
        }
        this.appendChild(form);
        ordenarCampos(form);
        if (this.inline) ordenarEnLinea(form);
        this._aplicarNombres(form);
    }

    _aplicarNombres(form) {
        if (!form || this._numero === undefined || this._numero === null) return;
        const { listo, cancelar } = nombresDeBotones(this._numero);
        form.querySelector('button[type="submit"]')?.setAttribute('aria-label', listo);
        form.querySelector('#cancelBtn')?.setAttribute('aria-label', cancelar);
    }
}
customElements.define('monto-form', MontoForm);
