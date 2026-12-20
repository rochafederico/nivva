// Spec 007, criterios 2, 5 y 6: una fila de "Mis monedas" con su casilla.
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * @param {{ id: string, nombre: string, signo: string, elegida: boolean }} moneda
 * @param {{ enUso: boolean, principal: boolean }} estado En uso o principal: marcada y sin poder desmarcarla.
 */
export function filaMoneda(moneda, { enUso, principal }) {
    const id = `moneda-${escapar(moneda.id)}`;
    const bloqueada = enUso || principal;
    const ayuda = enUso ? `<div id="${id}-ayuda" class="form-text w-100 mt-0">La usás en lo que ya cargaste.</div>` : '';
    const marca = principal ? ' <span class="badge text-bg-primary">Principal</span>' : '';
    return `
        <div class="list-group-item d-flex flex-wrap align-items-center column-gap-3">
            <div class="form-check d-flex flex-wrap align-items-center column-gap-2">
                <input class="form-check-input${bloqueada ? ' opacity-50' : ''}" type="checkbox" id="${id}" value="${escapar(moneda.id)}"
                    ${moneda.elegida || bloqueada ? 'checked' : ''} ${bloqueada ? 'disabled' : ''}
                    ${enUso ? `aria-describedby="${id}-ayuda"` : ''}>
                <label class="form-check-label opacity-100" for="${id}">${escapar(moneda.nombre)} (${escapar(moneda.signo)})${marca}</label>
                ${ayuda}
            </div>
        </div>`;
}
