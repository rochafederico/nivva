// Formulario de ingreso. Spec 007, criterio 12: la moneda ofrece las elegidas y viene sin elegir.
import '../../../shared/components/AppForm.js';
import '../../../shared/components/AppInput.js';
import { addIngreso } from '../ingresoRepository.js';
import { opcionesMoneda } from '../../../shared/config/monedas.js';

export class IngresoForm extends HTMLElement {
    constructor() {
        super();
        this._boundOnSubmit = this._onSubmit.bind(this);
        this._boundOnCancel = () => {
            this.dispatchEvent(new CustomEvent('ingreso:cancel', { bubbles: true, composed: true }));
        };
    }

    connectedCallback() {
        this.classList.add('d-block');
        this.render();
        this.form = this.querySelector('app-form');
        if (this.form && !this._listenersAttached) {
            this.form.addEventListener('form:submit', this._boundOnSubmit);
            this.form.addEventListener('form:cancel', this._boundOnCancel);
            this._listenersAttached = true;
        }
    }

    disconnectedCallback() {
        if (this.form && this._listenersAttached) {
            this.form.removeEventListener('form:submit', this._boundOnSubmit);
            this.form.removeEventListener('form:cancel', this._boundOnCancel);
            this._listenersAttached = false;
        }
    }

    _onSubmit(e) {
        const values = e.detail;
        const fecha = values.fecha;
        const periodo = fecha ? fecha.slice(0, 7) : '';
        const ingreso = {
            fecha,
            descripcion: values.descripcion,
            monto: Number(values.monto) || 0,
            moneda: values.moneda || 'ARS',
            periodo
        };
        addIngreso(ingreso).then(id => {
            window.dispatchEvent(new CustomEvent('ingreso:added', { detail: { id, ingreso }, bubbles: true, composed: true }));
            this.dispatchEvent(new CustomEvent('ingreso:saved', { detail: { id, ingreso }, bubbles: true, composed: true }));
        }).catch(err => {
            console.error('Error saving ingreso', err);
        });
    }

    reset() {
        const form = this.querySelector('app-form');
        if (form) {
            form.fields = this._campos();
            form.initialValues = { moneda: '' };
            this._applyMobileFirstLayout(form);
            form.clearValidationState();
        }
    }

    _campos() {
        return [
            { name: 'descripcion', label: 'Descripción', type: 'text', required: true },
            { name: 'monto', label: 'Monto', type: 'number', required: true, min: 0.01 },
            { name: 'moneda', label: 'Moneda', type: 'select', options: opcionesMoneda(), required: true, placeholder: 'Seleccioná una moneda…' },
            { name: 'fecha', label: 'Fecha', type: 'date', required: true },
        ];
    }

    render() {
        this.innerHTML = '';
        const form = document.createElement('app-form');
        form.fields = this._campos();
        form.submitText = 'Agregar ingreso';
        form.cancelText = 'Cancelar';
        this.appendChild(form);
        this._applyMobileFirstLayout(form);
    }

    _applyMobileFirstLayout(appForm) {
        const formEl = appForm.querySelector('form');
        const descripcionField = appForm.querySelector('[data-field-name="descripcion"]');
        const montoField = appForm.querySelector('[data-field-name="monto"]');
        const monedaField = appForm.querySelector('[data-field-name="moneda"]');
        const fechaField = appForm.querySelector('[data-field-name="fecha"]');
        const submitControls = formEl?.lastElementChild;
        if (!formEl || !descripcionField || !montoField || !monedaField || !fechaField || !submitControls) return;

        const amountRow = document.createElement('div');
        amountRow.className = 'row g-2 align-items-start ingreso-monto-row';
        montoField.className = 'mb-0 col-8 align-self-start';
        monedaField.className = 'mb-0 col-4 align-self-start';
        amountRow.append(montoField, monedaField);
        formEl.replaceChildren(descripcionField, amountRow, fechaField, submitControls);
    }
}

customElements.define('ingreso-form', IngresoForm);
