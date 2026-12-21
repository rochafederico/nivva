// Spec 007, T13: criterio 17, Eliminar todo vacía toda la base y reinicia las monedas.
import { assert } from './setup.js';
import { deleteAllData } from '../src/layout/dataActions.js';
import { addGasto, getAll as getGastos } from '../src/features/gastos/gastoRepository.js';
import { borrarMonedas, cargarMonedas, guardarMonedas, monedasActuales, monedasIniciales } from '../src/features/monedas/monedasRepository.js';

const COL = { id: 'propia-col', nombre: 'Pesos colombianos', signo: 'COL$', elegida: true };

async function eliminarTodo() {
    const [confirmar, esperar] = [globalThis.confirm, window.setTimeout];
    const avisos = [];
    const escuchar = (e) => avisos.push(e.detail.message);
    globalThis.confirm = () => true;
    window.setTimeout = (fn, ms) => (ms === 700 ? 0 : esperar(fn, ms)); // sin recargar la página
    window.addEventListener('app:notify', escuchar);
    await deleteAllData();
    window.removeEventListener('app:notify', escuchar);
    [globalThis.confirm, window.setTimeout] = [confirmar, esperar];
    return avisos.join(' ');
}

const elegidas = (registro) => registro.lista.filter((m) => m.elegida).map((m) => m.id).join();

async function conMonedasGuardadas() {
    console.log('  Criterio 17: Eliminar todo borra los datos y deja las monedas como la primera vez');
    await addGasto({ descripcion: 'Súper', monto: 10, moneda: 'propia-col', fecha: '2026-12-03' });
    const inicial = await cargarMonedas();
    await guardarMonedas({ lista: [...inicial.lista, COL], principal: 'propia-col' });
    const aviso = await eliminarTodo();
    assert((await getGastos()).length === 0, 'no quedan gastos');
    assert(aviso.includes('Eliminado: Egresos, Monedas.'), `nombra Monedas: ${aviso}`);
    const actuales = monedasActuales();
    assert(actuales.principal === 'ARS' && !actuales.guardada, 'Pesos vuelve a ser la principal, sin guardar');
    const despues = await cargarMonedas();
    assert(elegidas(despues) === elegidas(monedasIniciales(false)), 'al volver a cargar, solo Pesos');
    assert(!despues.lista.some((m) => m.id === COL.id), 'la moneda propia ya no está');
}

async function sinGuardar() {
    console.log('  Criterio 17: con monedas sin guardar, también se reinician y no se nombran');
    await borrarMonedas();
    await addGasto({ descripcion: 'Súper', monto: 10, moneda: 'USD', fecha: '2026-12-03' });
    assert(elegidas(await cargarMonedas()) === 'ARS,USD', 'Dólares elegida por los datos');
    const aviso = await eliminarTodo();
    assert(!aviso.includes('Monedas'), `no las nombra: ${aviso}`);
    assert(elegidas(await cargarMonedas()) === 'ARS', 'quedan solo Pesos');
}

export const tests = [conMonedasGuardadas, sinGuardar];
