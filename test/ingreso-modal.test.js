// Spec 006, criterios 16 a 19 y escenario de error al editar: la ventana "Editar ingreso".
import { assert, waitFor } from './setup.js';
import '../src/features/ingresos/components/IngresoModal.js';
import { getDB } from '../src/shared/database/initDB.js';
import { addIngreso, deleteAllIngresos, getAll } from '../src/features/ingresos/ingresoRepository.js';
import { getSelectedMonth } from '../src/shared/MonthFilter.js';

const avisos = [];
['ingreso:updated', 'app:notify'].forEach((t) => window.addEventListener(t, (e) => avisos.push(e.detail.foco ?? e.detail.message)));
const guardado = async () => (await getAll())[0];

async function armar() {
    await deleteAllIngresos();
    avisos.length = 0;
    const fecha = `${getSelectedMonth()}-01`;
    const datos = { descripcion: 'Sueldo octubre', monto: 752500, moneda: 'ARS', fecha };
    const ingreso = { ...datos, id: await addIngreso(datos), periodo: fecha.slice(0, 7) };
    const boton = document.body.appendChild(document.createElement('button'));
    const modal = document.body.appendChild(document.createElement('ingreso-modal'));
    await new Promise((r) => setTimeout(r, 0));
    await modal.openEdit(ingreso, boton);
    const form = modal.form.querySelector('app-form');
    const campo = (n) => form.querySelector(`[name="${n}"]`);
    const enviar = (cambios) => form.dispatchEvent(new CustomEvent('form:submit', { detail: { ...ingreso, ...cambios } }));
    return { modal, boton, form, campo, enviar, id: ingreso.id, fin: () => { modal.remove(); boton.remove(); } };
}

async function criterio16() {
    console.log('  Criterio 16: abre "Editar ingreso" con los datos cargados y el foco en Descripción');
    const { modal, form, campo, fin } = await armar();
    assert(modal.ui._modalEl.querySelector('.modal-title').textContent === 'Editar ingreso', 'título de la spec');
    const valores = ['descripcion', 'monto', 'moneda', 'fecha'].map((n) => campo(n).value).join();
    assert(valores === `Sueldo octubre,752500,ARS,${getSelectedMonth()}-01`, 'datos cargados');
    assert([...form.querySelectorAll('button')].map((b) => b.textContent).join() === 'Cancelar,Guardar cambios', 'botones');
    assert(await waitFor(() => document.activeElement === campo('descripcion')), 'foco en Descripción');
    fin();
}

async function criterio17() {
    console.log('  Criterio 17: guarda, devuelve el foco al ⋮ y anuncia; en otro mes dice cuál');
    let { enviar, boton, id, fin } = await armar();
    enviar({ descripcion: 'Sueldo de octubre' });
    await waitFor(() => avisos.length === 2);
    const { descripcion, id: mismo } = await guardado();
    assert(mismo === id && descripcion === 'Sueldo de octubre' && avisos.join() === `${id},Ingreso actualizado.`, 'guarda y anuncia');
    assert(document.activeElement === boton, 'el foco vuelve al ⋮');
    fin();
    ({ enviar, fin } = await armar());
    enviar({ fecha: '2020-10-05' });
    await waitFor(() => avisos.length === 2);
    const otroMes = avisos.join() === 'agregar,Ingreso actualizado en octubre de 2020.';
    assert(otroMes && (await guardado()).periodo === '2020-10', 'dice el mes, el foco va al + y el período sigue a la fecha');
    fin();
}

async function criterio18() {
    console.log('  Criterio 18: con un campo vacío no guarda y usa los textos de agregar');
    const { form, campo, fin } = await armar();
    campo('descripcion').value = '';
    form.querySelector('button[type="submit"]').click();
    assert((await guardado()).descripcion === 'Sueldo octubre' && avisos.length === 0, 'no guarda');
    assert(form.querySelector('[data-field-name="descripcion"] .invalid-feedback').textContent === 'Este campo es obligatorio.', 'mismo texto');
    fin();
}

async function criterio19() {
    console.log('  Criterio 19: Cancelar cierra sin guardar y el foco vuelve al ⋮');
    const { form, boton, fin } = await armar();
    form.querySelector('#cancelBtn').click();
    assert(await waitFor(() => document.activeElement === boton), 'el foco vuelve a su botón ⋮');
    assert((await guardado()).descripcion === 'Sueldo octubre' && avisos.length === 0, 'no guarda ni avisa');
    fin();
}

async function errorAlEditar() {
    console.log('  Error al editar: la ventana sigue abierta con lo escrito');
    const { modal, campo, enviar, fin } = await armar();
    campo('descripcion').value = 'Sueldo nuevo';
    const { transaction } = getDB();
    getDB().transaction = () => { throw new Error('sin lugar'); };
    enviar({ descripcion: 'Sueldo nuevo' });
    await waitFor(() => !modal._error.classList.contains('d-none'));
    getDB().transaction = transaction;
    const ok = modal._error.textContent === 'No pudimos guardar el ingreso. Intentá de nuevo.' && !avisos.length;
    assert(ok && campo('descripcion').value === 'Sueldo nuevo', 'muestra el error y conserva lo escrito');
    fin();
}

export const tests = [criterio16, criterio17, criterio18, criterio19, errorAlEditar];
