// Spec 007, criterio 3 y base de la T01: el registro de monedas, la semilla y la versión 9.
import { assert } from './setup.js';
import { getDB } from '../src/shared/database/initDB.js';
import { AJUSTES_STORE, VERSION } from '../src/shared/database/schema.js';
import { FakeIDB } from '../src/shared/database/localStorageFallback.js';
import { deleteDeudas } from '../src/features/deudas/deudaRepository.js';
import { deleteAllGastos } from '../src/features/gastos/gastoRepository.js';
import { addIngreso, deleteAllIngresos } from '../src/features/ingresos/ingresoRepository.js';
import { borrarMonedas, cargarMonedas, guardarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';

const elegidas = (registro) => registro.lista.filter((m) => m.elegida).map((m) => m.id).join();

async function vacio() {
    await deleteDeudas();
    await deleteAllGastos();
    await deleteAllIngresos();
    await borrarMonedas();
}

async function personaNueva() {
    console.log('  Criterio 3: sin nada cargado, solo Pesos y como principal');
    await vacio();
    const registro = await cargarMonedas();
    assert(elegidas(registro) === 'ARS' && registro.principal === 'ARS', 'solo Pesos, principal');
    assert(registro.guardada === false, 'todavía no se guardó');
    assert(registro.lista.map((m) => `${m.nombre} (${m.signo})`).join(' · ') === 'Pesos ($) · Dólares (US$) · Euros (€) · Reales (R$)', 'la semilla en orden');
    assert(monedasActuales() === registro, 'queda en memoria');
}

async function yaUsaba() {
    console.log('  Criterio 3: con algo cargado, Pesos y Dólares, y no cambia después');
    await vacio();
    await addIngreso({ descripcion: 'Sueldo', monto: 1000, moneda: 'ARS', fecha: '2026-11-01' });
    assert(elegidas(await cargarMonedas()) === 'ARS,USD', 'Pesos y Dólares');
    await deleteAllIngresos();
    assert(elegidas(await cargarMonedas()) === 'ARS,USD', 'el registro inicial se crea una sola vez');
}

async function guardar() {
    console.log('  Guardar: queda guardada y avisa');
    await vacio();
    const { lista } = await cargarMonedas();
    let aviso = false;
    const escuchar = () => { aviso = true; };
    window.addEventListener('monedas:saved', escuchar);
    await guardarMonedas({ lista: lista.map((m) => ({ ...m, elegida: m.id !== 'BRL' })), principal: 'USD' });
    window.removeEventListener('monedas:saved', escuchar);
    const leido = await cargarMonedas();
    assert(leido.guardada && leido.principal === 'USD' && elegidas(leido) === 'ARS,USD,EUR', 'se lee lo guardado');
    assert(aviso, 'emite monedas:saved');
    await borrarMonedas();
}

async function version9() {
    console.log('  Versión 9: almacén de ajustes, también sin IndexedDB');
    assert(VERSION === 9 && getDB().objectStoreNames.contains(AJUSTES_STORE), 'la base tiene el almacén');
    assert(Boolean(new FakeIDB().transaction(AJUSTES_STORE).objectStore(AJUSTES_STORE)), 'el respaldo también');
}

export const tests = [personaNueva, yaUsaba, guardar, version9];
