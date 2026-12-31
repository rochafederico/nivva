// Spec 006, criterios 15, 16, 17, 19 y 23 (ingreso): el ⋮ del ingreso abre "Editar ingreso" en "Todo" e "Ingresos".
import { assert, waitFor } from './setup.js';
import '../src/features/deudas/components/DebtList.js';
import '../src/features/ingresos/components/IngresoList.js';
import '../src/features/ingresos/components/IngresoModal.js';
import { addIngreso, deleteAllIngresos, getAll } from '../src/features/ingresos/ingresoRepository.js';
import { getSelectedMonth } from '../src/shared/MonthFilter.js';

const avisos = [];
window.addEventListener('app:notify', (e) => avisos.push(e.detail.message));
const fecha = () => `${getSelectedMonth()}-01`;
const trasAbrir = () => new Promise((r) => setTimeout(r, 120)); // UiModal da el foco 100 ms después
const boton = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button button`);
const elegir = (lista, id) => lista.querySelector(`[data-ingreso-id="${id}"] menu-button`)
    .dispatchEvent(new CustomEvent('menu:select', { detail: { value: 'edit' } }));

async function armar(tag) {
    await deleteAllIngresos();
    avisos.length = 0;
    const id = await addIngreso({ descripcion: 'Sueldo octubre', monto: 752500, moneda: 'ARS', fecha: fecha() });
    const fab = Object.assign(document.body.appendChild(document.createElement('button')), { id: 'add-fab' });
    const modal = Object.assign(document.body.appendChild(document.createElement('ingreso-modal')), { id: 'ingresoModal' });
    const lista = document.createElement(tag);
    if (tag === 'debt-list') lista.setAttribute('include-ingresos', '');
    document.body.appendChild(lista);
    await waitFor(() => boton(lista, id));
    return { id, fab, modal, lista, fin: () => { fab.remove(); modal.remove(); lista.remove(); } };
}

async function criterio15y23() {
    console.log('  Criterios 15 y 23: cada ingreso tiene su ⋮ con nombre y las opciones Editar y Eliminar');
    for (const tag of ['ingreso-list', 'debt-list']) {
        const { id, lista, fin } = await armar(tag);
        const menu = lista.querySelector(`[data-ingreso-id="${id}"] menu-button`);
        assert(boton(lista, id).getAttribute('aria-label') === 'Acciones del ingreso Sueldo octubre, 752500 pesos', `${tag}: nombre del ⋮`);
        assert(menu.options.map((o) => o.text).join() === 'Editar,Eliminar', `${tag}: ofrece Editar y Eliminar`);
        fin();
    }
}

async function criterios16y17() {
    console.log('  Criterios 16 y 17: Editar abre la ventana, la fila se actualiza y el foco vuelve al ⋮');
    for (const tag of ['ingreso-list', 'debt-list']) {
        const { id, fab, modal, lista, fin } = await armar(tag);
        elegir(lista, id);
        assert(await waitFor(() => modal.ui._modalEl.querySelector('.modal-title').textContent === 'Editar ingreso'), `${tag}: título`);
        assert(modal.form.querySelector('[name="descripcion"]').value === 'Sueldo octubre', `${tag}: trae sus datos`);
        await trasAbrir();
        const enviar = (cambios) => modal.form.querySelector('app-form').dispatchEvent(new CustomEvent('form:submit', {
            detail: { descripcion: 'Sueldo', monto: '800000', moneda: 'ARS', fecha: fecha(), ...cambios },
        }));
        enviar({});
        await waitFor(() => document.activeElement === boton(lista, id) && lista.textContent.includes('800.000'));
        assert(lista.textContent.includes('800.000') && (await getAll()).length === 1, `${tag}: la fila se actualiza`);
        assert(document.activeElement === boton(lista, id) && avisos.at(-1) === 'Ingreso actualizado.', `${tag}: foco y anuncio`);

        elegir(lista, id);
        await trasAbrir();
        enviar({ fecha: '2020-10-05' });
        assert(await waitFor(() => document.activeElement === fab), `${tag}: en otro mes el foco va al botón +`);
        assert(!boton(lista, id) && avisos.at(-1) === 'Ingreso actualizado en octubre de 2020.', `${tag}: sale de la lista`);
        fin();
    }
}

async function criterio19() {
    console.log('  Criterio 19: Cancelar no guarda y el foco vuelve al ⋮');
    const { id, modal, lista, fin } = await armar('ingreso-list');
    elegir(lista, id);
    await trasAbrir();
    modal.form.querySelector('#cancelBtn').click();
    assert(await waitFor(() => document.activeElement === boton(lista, id)), 'el foco vuelve a su ⋮');
    assert((await getAll())[0].descripcion === 'Sueldo octubre' && avisos.length === 0, 'no guarda ni avisa');
    fin();
}

export const tests = [criterio15y23, criterios16y17, criterio19];
