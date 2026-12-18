// El encabezado del detalle de un egreso: total pendiente y datos (spec 007: la moneda por su nombre).
import { el } from '../../../shared/utils/dom.js';
import { formatMoneda, todasLasMonedas } from '../../../shared/config/monedas.js';

const nombreMoneda = (id) => todasLasMonedas().find((m) => m.id === id)?.nombre || id;

function totalesPendientes(montos) {
    const totales = {};
    montos.filter((m) => !m.pagado).forEach((m) => {
        totales[m.moneda] = (totales[m.moneda] || 0) + (Number(m.monto) || 0);
    });
    return Object.entries(totales).map(([moneda, monto]) => formatMoneda(monto, moneda)).join(' / ') || '—';
}

function proximoVencimiento(montos) {
    const hoy = new Date().toISOString().slice(0, 10);
    const pendientes = montos.filter((m) => !m.pagado && m.vencimiento >= hoy)
        .sort((a, b) => a.vencimiento.localeCompare(b.vencimiento));
    return pendientes[0]?.vencimiento || '—';
}

const fila = (label, value) => el('div', {
    className: 'd-flex justify-content-between py-1 border-bottom',
    children: [
        el('span', { className: 'text-muted', text: label }),
        el('span', { className: 'fw-semibold text-end', text: value || '—' })
    ]
});

/** Devuelve el total pendiente y la lista de datos del egreso. */
export function resumenDetalle(deuda) {
    const montos = deuda.montos || [];
    const total = el('div', {
        className: 'text-center mb-4 p-3 rounded',
        style: 'background: var(--bs-primary-bg-subtle, #e7f0f2);',
        children: [
            el('div', { className: 'text-muted small mb-1', text: 'Total pendiente' }),
            el('div', { className: 'fw-bold fs-2', style: 'color: var(--bs-primary, #3d7982);', text: totalesPendientes(montos) })
        ]
    });
    const monedas = [...new Set(montos.map((m) => m.moneda))].map(nombreMoneda).join(', ') || '—';
    const datos = el('div', {
        className: 'mb-4',
        children: [
            fila('Acreedor', deuda.acreedor),
            fila('Tipo de deuda', deuda.tipoDeuda),
            fila('Moneda', monedas),
            fila('Próximo vencimiento', proximoVencimiento(montos)),
            ...(deuda.notas ? [fila('Notas', deuda.notas)] : [])
        ]
    });
    return [total, datos];
}
