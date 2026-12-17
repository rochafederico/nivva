// Spec 007, criterios 2, 5 y 6: una fila de "Mis monedas" con su casilla.
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * @param {{ id: string, nombre: string, signo: string, elegida: boolean }} moneda
 * @param {{ enUso: boolean, principal: boolean }} estado En uso o principal: marcada y sin poder desmarcarla.
 */
export function filaMoneda(moneda, { enUso, principal }) {
    const id = `moneda-${escapar(moneda.id)}`;
    const bloqueada = enUso || principal;
    const ayuda = enUso ? `<div id="${id}-ayuda" class="form-text">La usás en lo que ya cargaste.</div>` : '';
    const marca = principal ? ' <span class="badge text-bg-primary">Principal</span>' : '';
    return `
        <div class="list-group-item">
            <div class="form-check">
                <input class="form-check-input" type="checkbox" id="${id}" value="${escapar(moneda.id)}"
                    ${moneda.elegida || bloqueada ? 'checked' : ''} ${bloqueada ? 'disabled' : ''}
                    ${enUso ? `aria-describedby="${id}-ayuda"` : ''}>
                <label class="form-check-label opacity-100" for="${id}">${escapar(moneda.nombre)} (${escapar(moneda.signo)})${marca}</label>
                ${ayuda}
            </div>
        </div>`;
}
