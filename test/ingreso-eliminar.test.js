// Spec 006, criterios 20 y 21 y escenario de error al eliminar: Eliminar desde el ⋮ de un ingreso.
import { assert, waitFor } from './setup.js';
import '../src/features/ingresos/components/IngresoList.js';
import { getDB } from '../src/shared/database/initDB.js';
import { addIngreso, deleteAllIngresos, getAll } from '../src/features/ingresos/ingresoRepository.js';
import { fechaHablada } from '../src/features/montos/utils/montoHablado.js';
import { getSelectedMonth } from '../src/shared/MonthFilter.js';

const avisos = [];
window.addEventListener('app:notify', (e) => avisos.push(e.detail.message));
const dia = (d) => `${getSelectedMonth()}-0${d}`;
const boton = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button button`);
const eliminar = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button`)
    .dispatchEvent(new CustomEvent('menu:select', { detail: { value: 'delete' } }));

async function armar(descripciones) {
    await deleteAllIngresos();
    avisos.length = 0;
    const ids = [];
    for (const [i, descripcion] of descripciones.entries()) {
        ids.push(await addIngreso({ descripcion, monto: 752500, moneda: 'ARS', fecha: dia(i + 1) }));
    }
    const fab = Object.assign(document.body.appendChild(document.createElement('button')), { id: 'add-fab' });
    const lista = document.body.appendChild(document.createElement('ingreso-list'));
    await waitFor(() => lista.querySelectorAll('[data-ingreso-id]').length === ids.length);
    return { ids, fab, lista, fin: () => { fab.remove(); lista.remove(); } };
}

function responder(respuesta) {
    const original = globalThis.confirm;
    const preguntas = [];
    globalThis.confirm = (t) => { preguntas.push(t); return respuesta; };
    return { preguntas, restaurar: () => { globalThis.confirm = original; } };
}

async function criterio20() {
    console.log('  Criterio 20: confirma con el navegador; si se cancela no cambia nada');
    const { ids: [id], lista, fin } = await armar(['Sueldo octubre']);
    const { preguntas, restaurar } = responder(false);
    eliminar(lista, id);
    restaurar();
    assert(preguntas[0] === `¿Eliminar el ingreso "Sueldo octubre" de 752500 pesos del ${fechaHablada(dia(1))}?`, 'texto de la spec');
    assert(await waitFor(() => document.activeElement === boton(lista, id)), 'el foco vuelve a su ⋮');
    assert((await getAll()).length === 1 && avisos.length === 0, 'no cambia nada');
    fin();
}

async function criterio21() {
    console.log('  Criterio 21: elimina y pasa el foco a la siguiente, a la anterior o al botón +');
    const { ids: [a, b, c], fab, lista, fin } = await armar(['Sueldo', 'Aguinaldo', 'Venta']);
    const { restaurar } = responder(true);
    eliminar(lista, b);
    assert(await waitFor(() => document.activeElement === boton(lista, c)), 'pasa a la siguiente');
    assert(!boton(lista, b) && avisos.at(-1) === 'Ingreso eliminado.', 'la fila sale y se anuncia');
    eliminar(lista, c);
    assert(await waitFor(() => document.activeElement === boton(lista, a)), 'sin siguiente, pasa a la anterior');
    eliminar(lista, a);
    assert(await waitFor(() => document.activeElement === fab), 'sin filas, pasa al botón +');
    assert((await getAll()).length === 0, 'se borran de la base');
    restaurar();
    fin();
}

async function errorAlEliminar() {
    console.log('  Error al eliminar: la fila sigue y se anuncia');
    const { ids: [id], lista, fin } = await armar(['Sueldo octubre']);
    const { restaurar } = responder(true);
    const { transaction } = getDB();
    getDB().transaction = () => { throw new Error('sin lugar'); };
    eliminar(lista, id);
    await waitFor(() => avisos.length === 1);
    getDB().transaction = transaction;
    restaurar();
    assert(avisos[0] === 'No pudimos eliminar el ingreso. Intentá de nuevo.', 'mensaje de la spec');
    assert(boton(lista, id) && document.activeElement === boton(lista, id), 'la fila sigue y el foco queda en su ⋮');
    fin();
}

export const tests = [criterio20, criterio21, errorAlEliminar];
