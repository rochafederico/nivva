// Editar y eliminar desde el ⋮ de un ingreso y a quién darle el foco después (spec 006, criterios 16 a 21).
import { deleteIngreso } from '../ingresoRepository.js';
import { fechaHablada, montoHablado } from '../../montos/utils/montoHablado.js';

const EVENTOS = ['ingreso:updated', 'ingreso:deleted'];
const botonDe = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button button`);
const avisar = (message, type) => window.dispatchEvent(new CustomEvent('app:notify', { detail: { message, type } }));

/** A quién pasar el foco si se elimina la fila: la siguiente con ⋮, la anterior o el botón +. */
function focoAlEliminar(lista, id) {
    const ids = [...lista.querySelectorAll('[data-ingreso-id]')].map((fila) => Number(fila.dataset.ingresoId));
    const i = ids.indexOf(id);
    return ids[i + 1] ?? ids[i - 1] ?? 'agregar';
}

function enfocarDespues(lista, foco) {
    const destino = foco === 'agregar' ? document.getElementById('add-fab') : botonDe(lista, foco);
    destino?.focus();
}

async function eliminarIngreso(lista, { ingreso, boton }) {
    const texto = `¿Eliminar el ingreso "${ingreso.descripcion}" de ${montoHablado(ingreso.monto, ingreso.moneda)} del ${fechaHablada(ingreso.fecha)}?`;
    if (!confirm(texto)) {
        boton.focus();
        return;
    }
    const foco = focoAlEliminar(lista, ingreso.id);
    try {
        await deleteIngreso(ingreso.id);
    } catch (err) {
        console.error('Error al eliminar el ingreso', err);
        boton.focus();
        avisar('No pudimos eliminar el ingreso. Intentá de nuevo.', 'danger');
        return;
    }
    window.dispatchEvent(new CustomEvent('ingreso:deleted', { detail: { id: ingreso.id, foco } }));
    avisar('Ingreso eliminado.', 'success');
}

/** Conecta una lista con el ⋮ de sus ingresos. `recargar` la dibuja de nuevo. Devuelve cómo desconectarla. */
export function conectarIngresos(lista, recargar) {
    // La fila se dibuja de nuevo: el foco se da recién después.
    const alCambiar = async (e) => {
        await recargar();
        enfocarDespues(lista, e.detail?.foco);
    };
    EVENTOS.forEach((tipo) => window.addEventListener(tipo, alCambiar));
    lista.addEventListener('ingreso:edit', (e) => {
        document.getElementById('ingresoModal')?.openEdit(e.detail.ingreso, e.detail.boton);
    });
    lista.addEventListener('ingreso:delete', (e) => eliminarIngreso(lista, e.detail));
    return () => EVENTOS.forEach((tipo) => window.removeEventListener(tipo, alCambiar));
}
