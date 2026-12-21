// La vista previa de una copia antes de importarla. Spec 007, criterio 14: sus monedas y el mismo conteo que el aviso final.
import { leerLista } from './importarMovimientos.js';

const escapar = (texto) => String(texto ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function listaCorta(items, texto) {
    if (!items.length) return '<span class="text-muted small">Ninguno</span>';
    const visibles = items.slice(0, 3).map((i) => escapar(texto(i))).join(', ');
    const resto = items.length > 3 ? ` <span class="text-muted">+${items.length - 3} más</span>` : '';
    return `<span class="small">${visibles}${resto}</span>`;
}

/** ["Pesos (principal)", "Dólares"]: las elegidas de la copia. Vacía si la copia es anterior a la 007. */
export function monedasDeLaCopia(data) {
    const copia = data.monedas || data.data?.monedas;
    if (!copia?.lista) return [];
    return copia.lista
        .filter((m) => m.elegida || m.id === copia.principal)
        .sort((a, b) => (b.id === copia.principal) - (a.id === copia.principal))
        .map((m) => `${m.nombre}${m.id === copia.principal ? ' (principal)' : ''}`);
}

export function vistaPreviaImportar(data) {
    const deudas = data.deudas || data.data?.deudas || [];
    const ingresos = leerLista(data, 'ingresos');
    const gastos = leerLista(data, 'gastos');
    const fecha = data.metadata?.exportDate;
    const exportado = fecha && !isNaN(new Date(fecha).getTime())
        ? `<span class="small text-muted">Exportado: ${new Date(fecha).toLocaleDateString()}</span>` : '';
    const monedas = monedasDeLaCopia(data);
    return `
        <div class="border rounded p-3">
            <h3 class="h6 text-primary mb-2">📋 Vista previa</h3>
            <div class="d-flex flex-wrap gap-3 bg-body-tertiary rounded p-2 mb-3">
                <span class="small"><strong>${deudas.length + gastos.length}</strong> egresos · <strong>${ingresos.length}</strong> ingresos${monedas.length ? ` · <strong>${monedas.length}</strong> monedas` : ''}</span>
                ${exportado}
            </div>
            <div class="d-grid gap-1">
                <div><span class="fw-semibold small">Egresos: </span>${listaCorta([...deudas, ...gastos], (e) => e.acreedor || e.descripcion)}</div>
                <div><span class="fw-semibold small">Ingresos: </span>${listaCorta(ingresos, (i) => i.descripcion || 'Ingreso')}</div>
                ${monedas.length ? `<div><span class="fw-semibold small">Monedas: </span><span class="small">${escapar(monedas.join(', '))}</span></div>` : ''}
            </div>
        </div>`;
}
