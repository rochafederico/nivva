// Spec 007, T12: criterio 14, la vista previa de importar muestra las monedas de la copia.
import { assert } from './setup.js';
import { vistaPreviaImportar } from '../src/features/import-export/components/vistaPreviaImportar.js';
import '../src/features/import-export/components/ImportDataModal.js';
import { borrarMonedas } from '../src/features/monedas/monedasRepository.js';

const BASE = { deudas: [], ingresos: [], gastos: [] };
const MONEDAS = {
    principal: 'propia-col',
    lista: [
        { id: 'ARS', nombre: 'Pesos', signo: '$', elegida: true },
        { id: 'USD', nombre: 'Dólares', signo: 'US$', elegida: false },
        { id: 'propia-col', nombre: 'Pesos <colombianos>', signo: 'COL$', elegida: true },
    ],
};

function lineaMonedas(data) {
    const div = document.createElement('div');
    div.innerHTML = vistaPreviaImportar(data);
    const fila = [...div.querySelectorAll('.d-grid > div')].find((d) => d.textContent.startsWith('Monedas:'));
    return fila?.textContent.trim();
}

async function conMonedas() {
    console.log('  Criterio 14: la vista previa nombra las monedas elegidas, primero la principal');
    assert(lineaMonedas({ ...BASE, monedas: MONEDAS }) === 'Monedas: Pesos <colombianos> (principal), Pesos', 'las nombra y marca la principal');
    const div = document.createElement('div');
    div.innerHTML = vistaPreviaImportar({ ...BASE, monedas: MONEDAS });
    assert(!div.querySelector('colombianos'), 'escapa los nombres');
}

async function copiaVieja() {
    console.log('  Criterio 14: con una copia de antes de la 007 no aparece la línea de monedas');
    assert(lineaMonedas(BASE) === undefined, 'sin línea de monedas');
}

async function mismoConteo() {
    console.log('  Criterio 14: la vista previa cuenta egresos e ingresos como el aviso final, aunque sean 0');
    const div = document.createElement('div');
    div.innerHTML = vistaPreviaImportar(BASE);
    assert(div.querySelector('.bg-body-tertiary').textContent.trim() === '0 egresos · 0 ingresos', 'cuenta egresos e ingresos');
    assert(!div.textContent.includes('montos'), 'ya no cuenta montos');
    assert(div.textContent.includes('Ingresos: Ninguno'), 'la línea de ingresos aparece siempre');
    const conDatos = { deudas: [{ acreedor: 'Banco', montos: [{}, {}] }], gastos: [{ descripcion: 'Luz' }], ingresos: [{ descripcion: 'Sueldo' }, { descripcion: 'Bono' }] };
    div.innerHTML = vistaPreviaImportar(conDatos);
    assert(div.querySelector('.bg-body-tertiary').textContent.trim() === '2 egresos · 2 ingresos', 'suma deudas y gastos');
}

async function cuentaMonedas() {
    console.log('  Criterio 14: la vista previa y el aviso final cuentan las monedas de la copia');
    const div = document.createElement('div');
    div.innerHTML = vistaPreviaImportar({ ...BASE, monedas: MONEDAS });
    assert(div.querySelector('.bg-body-tertiary').textContent.trim() === '0 egresos · 0 ingresos · 2 monedas', 'cuenta las monedas');
    await borrarMonedas();
    const avisos = [];
    const anotar = (e) => avisos.push(e.detail.message);
    window.addEventListener('app:notify', anotar);
    const modal = document.body.appendChild(document.createElement('import-data-modal'));
    modal.importData = { ...BASE, monedas: MONEDAS };
    await modal.importDataToDb();
    modal.remove();
    window.removeEventListener('app:notify', anotar);
    await borrarMonedas();
    assert(avisos.includes('✅ Importación exitosa: 0 egresos, 0 ingresos, 2 monedas.'), 'el aviso da los mismos números');
}

export const tests = [conMonedas, copiaVieja, mismoConteo, cuentaMonedas];
