// Editar desde el ⋮ de un ingreso y a quién darle el foco después (spec 006, criterios 16, 17 y 19).
const EVENTOS = ['ingreso:updated'];
const botonDe = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button button`);

function enfocarDespues(lista, foco) {
    const destino = foco === 'agregar' ? document.getElementById('add-fab') : botonDe(lista, foco);
    destino?.focus();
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
    return () => EVENTOS.forEach((tipo) => window.removeEventListener(tipo, alCambiar));
}
