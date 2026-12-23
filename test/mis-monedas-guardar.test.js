// Spec 007, T09: criterio 13, cerrar sin avisos, y el escenario de error al guardar un cambio.
import { assert, waitFor } from './setup.js';
import { getDB } from '../src/shared/database/initDB.js';
import { AJUSTES_STORE } from '../src/shared/database/schema.js';
import { monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abierta, abrir, casilla, cerrada, cerrar, marcadas, ventana } from './mis-monedas.test.js';

async function criterio13() {
    console.log('  Criterio 13: la ✕ y Escape cierran sin avisar y el foco vuelve al menú, aunque nunca se haya guardado');
    await abrir();
    const cierre = new Event('hide.bs.modal', { cancelable: true }); // Escape: el cierre de Bootstrap (keyboard: true)
    ventana()._modalEl.dispatchEvent(cierre);
    const cruz = $('.btn-close');
    assert(!cierre.defaultPrevented && cruz?.dataset.bsDismiss === 'modal', 'nada frena Escape ni la ✕');
    cerrar();
    assert(await cerrada() && monedasActuales().guardada === false, 'cierra, el foco vuelve al menú y no guarda nada');
}

async function errorAlGuardar() {
    console.log('  Error: si un cambio no se puede guardar, el interruptor vuelve a como estaba y lo dice');
    await abrir();
    const proto = Object.getPrototypeOf(getDB().transaction([AJUSTES_STORE]).objectStore(AJUSTES_STORE));
    const put = proto.put;
    proto.put = () => { throw new Error('sin lugar'); };
    casilla('USD').click();
    const error = await waitFor(() => $('[data-error]:not([hidden])'));
    proto.put = put;
    assert(error?.textContent === 'No pudimos guardar tus monedas. Intentá de nuevo.', 'mensaje de error');
    assert(abierta() && marcadas() === 'ARS' && !monedasActuales().guardada, 'el interruptor vuelve a como estaba');
    assert(document.activeElement === casilla('USD'), 'el foco sigue en el interruptor');
    casilla('USD').click();
    casilla('EUR').click(); // dos seguidos: se guardan en fila y ninguno pisa al otro (criterio 4)
    await waitFor(() => monedasActuales().lista?.filter((m) => m.elegida).length === 3);
    assert(error.hidden && marcadas() === 'ARS,USD,EUR', 'al reintentar se guarda, el error se va y no se pierde nada');
    cerrar();
    await cerrada();
}

export const tests = [criterio13, errorAlGuardar];
