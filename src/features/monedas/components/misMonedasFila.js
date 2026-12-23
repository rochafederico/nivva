// Spec 007, criterios 2, 4, 5, 6 y 9: una fila de "Mis monedas" con su interruptor.
export const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * @param {{ id: string, nombre: string, signo: string, elegida: boolean }} moneda
 * @param {{ enUso: boolean, principal: boolean }} estado En uso o principal: marcada y sin poder desmarcarla.
 *   Va con aria-disabled y no disabled, para que reciba el foco (criterio 5). Un candado lo muestra a la vista.
 */
export function filaMoneda(moneda, { enUso, principal }) {
    const id = `moneda-${escapar(moneda.id)}`;
    const bloqueada = enUso || principal;
    const ayuda = enUso ? `<div id="${id}-ayuda" class="form-text w-100 mt-0">La usás en lo que ya cargaste.</div>` : '';
    const marca = principal ? ' <span class="badge text-bg-primary">Principal</span>' : '';
    const candado = bloqueada ? ' <i class="bi bi-lock-fill text-body-secondary" aria-hidden="true"></i>' : '';
    const boton = (dato, texto) => `<button type="button" class="btn btn-link btn-sm p-0" data-${dato}="${escapar(moneda.id)}"
        aria-label="${texto} ${escapar(moneda.nombre)}">${texto}</button>`;
    const hacer = moneda.elegida && !principal ? boton('principal', 'Hacer principal') : '';
    return `
        <div class="list-group-item d-flex align-items-center gap-2 py-2">
            <div class="form-check form-switch d-flex flex-wrap align-items-center column-gap-2 flex-grow-1 ps-0 mb-0">
                <input class="form-check-input ms-0 mt-0 flex-shrink-0${bloqueada ? ' opacity-50' : ''}" type="checkbox" role="switch" id="${id}" value="${escapar(moneda.id)}"
                    ${moneda.elegida || bloqueada ? 'checked' : ''} ${bloqueada ? 'aria-disabled="true"' : ''}
                    ${enUso ? `aria-describedby="${id}-ayuda"` : ''}>
                <label class="form-check-label opacity-100" for="${id}">${escapar(moneda.nombre)} (${escapar(moneda.signo)})${marca}${candado}</label>
                ${ayuda}
            </div>
            <div class="d-flex flex-column align-items-end text-nowrap">${hacer}${boton('cambiar', 'Editar')}</div>
        </div>`;
}
