// Spec 007, T02: criterio 11 y el error al guardar.
import { assert, waitFor } from './setup.js';
import { getDB } from '../src/shared/database/initDB.js';
import { AJUSTES_STORE } from '../src/shared/database/schema.js';
import { monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abierta, abrir, casilla, cerrada, marcadas } from './mis-monedas.test.js';

const avisos = [];
window.addEventListener('app:notify', (e) => avisos.push(e.detail.message));

async function criterio11() {
    console.log('  Criterio 11: Guardar cierra, avisa y devuelve el foco al menú');
    await abrir();
    avisos.length = 0;
    casilla('EUR').click();
    $('[data-guardar]').click();
    await waitFor(() => avisos.length);
    assert(avisos[0] === 'Listo, guardamos tus monedas.', 'mensaje de la spec');
    assert(await cerrada(), 'se cierra y el foco vuelve al menú');
    const actuales = monedasActuales();
    assert(actuales.guardada && actuales.lista.filter((m) => m.elegida).map((m) => m.id).join() === 'ARS,EUR', 'guardó lo marcado');
}

async function errorAlGuardar() {
    console.log('  Error: si no se puede guardar, sigue abierta y lo dice');
    await abrir();
    avisos.length = 0;
    casilla('USD').click();
    const proto = Object.getPrototypeOf(getDB().transaction([AJUSTES_STORE]).objectStore(AJUSTES_STORE));
    const put = proto.put;
    proto.put = () => { throw new Error('sin lugar'); };
    $('[data-guardar]').click();
    const error = await waitFor(() => $('[data-error]:not([hidden])'));
    proto.put = put;
    assert(error?.textContent === 'No pudimos guardar tus monedas. Intentá de nuevo.', 'mensaje de error');
    assert(abierta() && marcadas() === 'ARS,USD' && !avisos.length, 'sigue abierta con lo marcado');
    $('[data-cancelar]').click();
    await cerrada();
}

export const tests = [criterio11, errorAlGuardar];
