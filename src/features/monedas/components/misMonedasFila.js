// Spec 007, criterios 2, 5, 6 y 9: una fila de "Mis monedas" con su casilla.
export const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * @param {{ id: string, nombre: string, signo: string, elegida: boolean }} moneda
 * @param {{ enUso: boolean, principal: boolean }} estado En uso o principal: marcada y sin poder desmarcarla.
 *   Va con aria-disabled y no disabled, para que reciba el foco (criterio 5).
 */
export function filaMoneda(moneda, { enUso, principal }) {
    const id = `moneda-${escapar(moneda.id)}`;
    const bloqueada = enUso || principal;
    const ayuda = enUso ? `<div id="${id}-ayuda" class="form-text w-100 mt-0">La usás en lo que ya cargaste.</div>` : '';
    const marca = principal ? ' <span class="badge text-bg-primary">Principal</span>' : '';
    const boton = (dato, texto) => `<button type="button" class="btn btn-link p-0" data-${dato}="${escapar(moneda.id)}"
        aria-label="${texto} ${escapar(moneda.nombre)}">${texto}</button>`;
    const hacer = moneda.elegida && !principal ? boton('principal', 'Hacer principal') : '';
    return `
        <div class="list-group-item d-flex flex-wrap align-items-center column-gap-3">
            <div class="form-check d-flex flex-wrap align-items-center column-gap-2">
                <input class="form-check-input${bloqueada ? ' opacity-50' : ''}" type="checkbox" id="${id}" value="${escapar(moneda.id)}"
                    ${moneda.elegida || bloqueada ? 'checked' : ''} ${bloqueada ? 'aria-disabled="true"' : ''}
                    ${enUso ? `aria-describedby="${id}-ayuda"` : ''}>
                <label class="form-check-label opacity-100" for="${id}">${escapar(moneda.nombre)} (${escapar(moneda.signo)})${marca}</label>
                ${ayuda}
            </div>
            <div class="d-flex flex-wrap column-gap-3 ms-auto">${hacer}${boton('cambiar', 'Cambiar')}</div>
        </div>`;
}
