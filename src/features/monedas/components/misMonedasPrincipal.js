// Spec 007, criterio 5: el campo "Moneda principal", arriba de la lista de "Mis monedas".
import { escapar } from './misMonedasFila.js';

/** Ofrece las monedas activadas, por su nombre y en el orden de la lista, con la principal elegida. */
export function campoPrincipal(lista, principal) {
    const opciones = lista.filter((m) => m.elegida || m.id === principal)
        .map((m) => `<option value="${escapar(m.id)}"${m.id === principal ? ' selected' : ''}>${escapar(m.nombre)}</option>`);
    return `
        <label class="form-label" for="moneda-principal">Moneda principal</label>
        <select class="form-select" id="moneda-principal" data-moneda-principal aria-describedby="moneda-principal-ayuda">
            ${opciones.join('')}
        </select>
        <div id="moneda-principal-ayuda" class="form-text">Es la que ves en el Inicio.</div>`;
}
