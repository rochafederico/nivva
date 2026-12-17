// Spec 007, T06: criterio 12 en montos y refinanciar, y la forma hablada con los nombres de las monedas.
import { assert } from './setup.js';
import '../src/features/montos/components/MontoForm.js';
import '../src/features/refinanciar/components/RefinanciarForm.js';
import { montoHablado } from '../src/features/montos/utils/montoHablado.js';
import { borrarMonedas, cargarMonedas, guardarMonedas } from '../src/features/monedas/monedasRepository.js';

const opciones = (el) => [...el.querySelectorAll('[name="moneda"] option')].map((o) => o.textContent).join(' · ');

async function elegir(cambios = {}, propias = []) {
    await borrarMonedas();
    const { lista } = await cargarMonedas();
    const nueva = lista.map((m) => ({ ...m, ...cambios[m.id], elegida: m.id !== 'USD' }));
    await guardarMonedas({ lista: [...nueva, ...propias], principal: 'ARS' });
}

async function hablado() {
    console.log('  Forma hablada: singular y plural en las sugeridas; el nombre tal cual en las propias o cambiadas');
    await elegir({ USD: { nombre: 'Verdes' } }, [{ id: 'propia-1', nombre: 'Pesos chilenos', signo: 'CLP', elegida: true }]);
    assert(montoHablado(1, 'EUR') === '1 euro' && montoHablado(2.5, 'BRL') === '2,50 reales', 'euro y reales');
    assert(montoHablado(1, 'ARS') === '1 peso', 'peso como siempre');
    assert(montoHablado(5, 'USD') === '5 Verdes', 'Dólares cambiada: con su nombre nuevo');
    assert(montoHablado(1, 'propia-1') === '1 Pesos chilenos', 'propia: sin pasar a singular');
}

async function montos() {
    console.log('  Criterio 12 en montos: las elegidas, sin elegir; al editar, con su moneda');
    await elegir();
    const nuevo = document.body.appendChild(document.createElement('monto-form'));
    assert(opciones(nuevo) === 'Seleccioná una moneda… · Pesos · Euros · Reales', 'solo las elegidas, por nombre');
    assert(nuevo.querySelector('[name="moneda"]').value === '', 'un monto nuevo viene sin elegir');
    nuevo.monto = { monto: 10, moneda: 'USD', vencimiento: '2026-12-10' };
    assert(nuevo.querySelector('[name="moneda"]').value === 'USD', 'al editar viene con su moneda, aunque no esté elegida');
    nuevo.remove();
}

async function refinanciar() {
    console.log('  Criterio 12 en refinanciar: las monedas de lo que se reemplaza, por nombre');
    await elegir();
    const form = document.body.appendChild(document.createElement('refinanciar-form'));
    form.preparar({ id: 1, acreedor: 'Banco', montos: [{ monto: 1, moneda: 'EUR', pagado: false }, { monto: 2, moneda: 'ARS', pagado: false }] });
    assert(opciones(form) === 'Seleccioná una moneda · Pesos · Euros', 'Pesos y Euros, en el orden de la lista');
    form.remove();
    await borrarMonedas();
}

export const tests = [hablado, montos, refinanciar];
