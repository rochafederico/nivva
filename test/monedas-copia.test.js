// Spec 007, T08: criterio 15, las monedas en la copia de seguridad.
import { assert } from './setup.js';
import '../src/features/import-export/components/ExportDataModal.js';
import '../src/features/import-export/components/ImportDataModal.js';
import { deleteDeudas } from '../src/features/deudas/deudaRepository.js';
import { deleteAllGastos, getAll as getGastos } from '../src/features/gastos/gastoRepository.js';
import { deleteAllIngresos } from '../src/features/ingresos/ingresoRepository.js';
import { borrarMonedas, cargarMonedas, guardarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';

const elegidas = () => monedasActuales().lista.filter((m) => m.elegida).map((m) => m.id).join();
const nombre = (id) => monedasActuales().lista.find((m) => m.id === id)?.nombre;
const CHILENOS = { nombre: 'Pesos chilenos', signo: 'CLP', elegida: true };

async function deCero() {
    await Promise.all([deleteDeudas(), deleteAllGastos(), deleteAllIngresos()]);
    await borrarMonedas();
    await cargarMonedas();
}

async function exportar() {
    const [crearUrl, click] = [URL.createObjectURL, window.HTMLAnchorElement.prototype.click];
    let archivo;
    URL.createObjectURL = (blob) => { archivo = blob; return 'blob:copia'; };
    window.HTMLAnchorElement.prototype.click = () => {};
    const modal = document.body.appendChild(document.createElement('export-data-modal'));
    await modal.open(document.body);
    [URL.createObjectURL, window.HTMLAnchorElement.prototype.click] = [crearUrl, click];
    modal.remove();
    return JSON.parse(await archivo.text());
}

async function importar(datos) {
    const modal = document.body.appendChild(document.createElement('import-data-modal'));
    modal.importData = datos;
    await modal.importDataToDb();
    modal.remove();
}

async function copiaConMonedas() {
    console.log('  Criterio 15: la copia guarda las monedas y la principal, y vuelven al restaurarla');
    await deCero();
    const lista = monedasActuales().lista.map((m) => (m.id === 'USD' ? { ...m, nombre: 'Dólar blue', elegida: true } : { ...m, elegida: m.id !== 'BRL' }));
    await guardarMonedas({ lista, principal: 'EUR' });
    const copia = await exportar();
    assert(copia.monedas?.principal === 'EUR' && copia.monedas.lista.length === 4, 'la copia incluye las monedas y la principal');
    await deCero();
    await importar(copia);
    assert(monedasActuales().principal === 'EUR' && nombre('USD') === 'Dólar blue', 'vuelven la principal y el nombre');
    assert(elegidas() === 'ARS,USD,EUR', 'vuelven las elegidas');
}

async function copiaAnterior() {
    console.log('  Criterio 15: una copia anterior deja Pesos, Dólares y las que usan sus datos');
    await deCero();
    await importar({ deudas: [], ingresos: [], gastos: [{ descripcion: 'Viaje', monto: 10, moneda: 'BRL', fecha: '2026-11-03' }] });
    assert(elegidas() === 'ARS,USD,BRL' && monedasActuales().principal === 'ARS', 'Pesos, Dólares y Reales, con Pesos principal');
}

async function propiaRepetida() {
    console.log('  Criterio 15: una propia con el mismo nombre que una local se une, y sus datos la siguen');
    await deCero();
    await guardarMonedas({ lista: [...monedasActuales().lista, { id: 'propia-local', ...CHILENOS }], principal: 'ARS' });
    const copia = { deudas: [], ingresos: [], gastos: [{ descripcion: 'Viaje', monto: 10, moneda: 'propia-copia', fecha: '2026-11-03' }],
        monedas: { lista: [{ id: 'propia-copia', ...CHILENOS, nombre: 'pesos CHILENOS' }], principal: 'propia-copia' } };
    await importar(copia);
    const propias = monedasActuales().lista.filter((m) => m.id.startsWith('propia-'));
    assert(propias.length === 1 && propias[0].id === 'propia-local', 'queda una sola, la local');
    assert((await getGastos())[0]?.moneda === 'propia-local', 'el gasto pasa a la local');
    assert(monedasActuales().principal === 'ARS', 'la principal local no cambia');
    await deCero();
}

export const tests = [copiaConMonedas, copiaAnterior, propiaRepetida];
