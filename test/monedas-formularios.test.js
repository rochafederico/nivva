// Spec 007, T05: criterio 12 en gastos e ingresos, y el escenario de la app vacía.
import { assert } from './setup.js';
import '../src/features/gastos/components/GastoForm.js';
import '../src/features/ingresos/components/IngresoForm.js';
import { borrarMonedas, cargarMonedas, guardarMonedas } from '../src/features/monedas/monedasRepository.js';
import { gastoFormErrores } from '../src/features/gastos/components/gastoFormErrores.js';

const opciones = (el) => [...el.querySelectorAll('[name="moneda"] option')].map((o) => `${o.value}:${o.textContent}`).join(' · ');
const armar = (tag) => document.body.appendChild(document.createElement(tag));

async function vacio() {
    console.log('  Vacío: sin configurar, la moneda ofrece Pesos y viene sin elegir');
    await borrarMonedas();
    for (const tag of ['gasto-form', 'ingreso-form']) {
        const form = armar(tag);
        assert(opciones(form) === ':Seleccioná una moneda… · ARS:Pesos', `${tag}: solo Pesos, por su nombre`);
        assert(form.querySelector('[name="moneda"]').value === '', `${tag}: sin elegir`);
        form.remove();
    }
}

async function criterio12() {
    console.log('  Criterio 12: solo las marcadas, en el orden de la lista; al editar viene con su moneda');
    const { lista } = await cargarMonedas();
    const elegidas = ['ARS', 'EUR', 'BRL'];
    await guardarMonedas({ lista: lista.map((m) => ({ ...m, elegida: elegidas.includes(m.id) })), principal: 'ARS' });
    const ingreso = armar('ingreso-form');
    assert(opciones(ingreso) === ':Seleccioná una moneda… · ARS:Pesos · EUR:Euros · BRL:Reales', 'ingreso: las elegidas');
    ingreso.remove();
    const gasto = armar('gasto-form');
    gasto.preparar({ descripcion: 'Café', monto: 5, moneda: 'USD', fecha: '2026-11-01' });
    assert(gasto.querySelector('[name="moneda"]').value === 'USD', 'al editar viene con su moneda, aunque no esté elegida');
    gasto.preparar();
    assert(!opciones(gasto).includes('USD') && gasto.querySelector('[name="moneda"]').value === '', 'nuevo: sin Dólares y sin elegir');
    assert(!gastoFormErrores({ descripcion: 'x', monto: 1, moneda: 'EUR', fecha: '2026-11-01' }).moneda, 'Euros es válida');
    assert(gastoFormErrores({ descripcion: 'x', monto: 1, moneda: '', fecha: '2026-11-01' }).moneda === 'Seleccioná una moneda.', 'sin elegir pide la moneda');
    gasto.remove();
    await borrarMonedas();
}

export const tests = [vacio, criterio12];
