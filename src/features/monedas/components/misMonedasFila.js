// Spec 007, criterios 2, 4, 5, 6 y 9: una fila de "Mis monedas" con su interruptor.
export const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * @param {{ id: string, nombre: string, signo: string, elegida: boolean }} moneda
 * Solo las propias tienen Editar (criterio 9).
 * @param {{ enUso: boolean, principal: boolean }} estado En uso o principal: activada y sin poder desactivarla.
 *   Va con aria-disabled y no disabled, para que reciba el foco y se vea igual que las demás (criterio 6).
 *   La ayuda dice por qué; si está en uso y además es la principal, dice solo lo del uso.
 */
export function filaMoneda(moneda, { enUso, principal }) {
    const id = `moneda-${escapar(moneda.id)}`;
    const bloqueada = enUso || principal;
    const porque = enUso ? 'la usás en lo que ya cargaste' : 'es la principal';
    const ayuda = bloqueada ? `<div id="${id}-ayuda" class="form-text w-100 mt-0">No la podés quitar: ${porque}.</div>` : '';
    const editar = !moneda.id.startsWith('propia-') ? '' : `<button type="button" class="btn btn-link btn-sm p-0 text-nowrap" data-cambiar="${escapar(moneda.id)}"
        aria-label="Editar ${escapar(moneda.nombre)}">Editar</button>`;
    return `
        <div class="list-group-item d-flex align-items-center gap-2 py-2">
            <div class="form-check form-switch d-flex flex-wrap align-items-center column-gap-2 flex-grow-1 ps-0 mb-0">
                <input class="form-check-input ms-0 mt-0 flex-shrink-0" type="checkbox" role="switch" id="${id}" value="${escapar(moneda.id)}"
                    ${moneda.elegida || bloqueada ? 'checked' : ''} ${bloqueada ? `aria-disabled="true" aria-describedby="${id}-ayuda"` : ''}>
                <label class="form-check-label" for="${id}">${escapar(moneda.nombre)} (${escapar(moneda.signo)})</label>
                ${ayuda}
            </div>
            ${editar}
        </div>`;
}
