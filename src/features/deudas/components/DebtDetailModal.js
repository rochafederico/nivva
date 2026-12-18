// src/features/deudas/components/DebtDetailModal.js
// Web Component <debt-detail-modal> - Modal para ver el detalle de una deuda

import '../../../shared/components/UiModal.js';
import { el } from '../../../shared/utils/dom.js';
import { resumenDetalle } from './detalleResumen.js';
import { abrirRefinanciar } from '../../refinanciar/components/abrirRefinanciar.js';
import { historialRefinanciacion } from './historialRefinanciacion.js';
import { seccionMontos } from './detalleMontos.js';

export class DebtDetailModal extends HTMLElement {
    constructor() {
        super();
        this.deuda = null;
    }

    connectedCallback() {
        this.classList.add('d-block');
        this.render();
        this.ui = this.querySelector('ui-modal');

        const dialog = this.ui && this.ui.querySelector('.modal-dialog');
        if (dialog) {
            dialog.classList.add('modal-lg', 'modal-dialog-scrollable');
        }
    }

    async openDetail(deuda) {
        this.deuda = deuda;
        this.ui.setTitle('Detalle del egreso');
        this._renderContent();
        this.ui.open();
        await this._cargarRefinanciados(deuda);
    }

    async _cargarRefinanciados(deuda) {
        try {
            const secciones = await historialRefinanciacion(deuda.id);
            if (this.deuda === deuda) this.lugarRefinanciados.replaceChildren(...secciones);
        } catch (err) {
            console.error('No se pudieron leer las refinanciaciones', err);
        }
    }

    _refinanciar() {
        const { opener } = this.ui;
        this.ui.returnFocusTo(null);
        this.ui.addEventListener('ui-modal:cerrado', () => abrirRefinanciar(this.deuda, opener), { once: true });
        this.close();
    }

    close() {
        this.ui.close();
    }

    attachOpener(el) {
        this.ui.returnFocusTo(el);
    }

    _renderContent() {
        this.ui.clearBody();
        if (!this.deuda) return;

        const montos = this.deuda.montos || [];
        const [headerSection, infoSection] = resumenDetalle(this.deuda);

        // Montos section — priority visual section
        const montosSection = seccionMontos(montos);
        this.lugarRefinanciados = el('div');

        const closeButton = el('button', {
            className: 'btn btn-secondary',
            text: 'Cerrar',
            attrs: { type: 'button' }
        });
        closeButton.addEventListener('click', () => this.close());

        const actions = [closeButton];
        const editButton = el('button', {
            className: 'btn btn-primary',
            text: 'Editar',
            attrs: { type: 'button' }
        });
        editButton.addEventListener('click', () => {
            this.close();
            window.dispatchEvent(new CustomEvent('deuda:edit', { detail: this.deuda }));
        });
        if (montos.some(m => !m.pagado)) {
            const refinanciar = el('button', {
                className: 'btn btn-primary',
                text: 'Refinanciar',
                attrs: { type: 'button', 'aria-label': `Refinanciar ${this.deuda.acreedor}` }
            });
            refinanciar.addEventListener('click', () => this._refinanciar());
            actions.unshift(refinanciar);
        }
        actions.unshift(editButton);

        const content = el('div', {
            children: [
                headerSection,
                infoSection,
                montosSection,
                this.lugarRefinanciados,
                el('div', {
                    className: 'd-flex justify-content-end gap-2 mt-3',
                    children: actions
                })
            ]
        });
        this.ui.appendChild(content);
    }

    render() {
        this.innerHTML = `<ui-modal></ui-modal>`;
    }
}

customElements.define('debt-detail-modal', DebtDetailModal);

