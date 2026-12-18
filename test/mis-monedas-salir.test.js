// Spec 007, T07: criterio 13, el aviso al salir sin configurar.
import { assert } from './setup.js';
import { guardarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abierta, abrir, cerrada, marcadas, ventana } from './mis-monedas.test.js';

const AVISO = 'La moneda va a quedar en pesos. La podés cambiar después.';
const aviso = () => $('[data-aviso] [role="alert"]');
const escape = (el) => el.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

async function criterio13() {
    console.log('  Criterio 13: sin configurar y sin datos, Cancelar avisa; Volver, Escape y Seguir');
    await abrir();
    $('[data-cancelar]').click();
    assert(abierta() && aviso()?.textContent.includes(AVISO), 'no cierra: avisa que queda en pesos');
    assert(document.activeElement === aviso(), 'el foco va al aviso');
    $('[data-volver]').click();
    assert(!aviso() && document.activeElement === $('[data-cancelar]'), 'Volver cierra el aviso y el foco vuelve a Cancelar');
    assert(marcadas() === 'ARS', 'lo marcado sin cambios');
    $('[data-cancelar]').click();
    escape(aviso());
    assert(!aviso() && abierta() && document.activeElement === $('[data-cancelar]'), 'Escape en el aviso hace lo mismo que Volver');
    const cierre = new Event('hide.bs.modal', { cancelable: true });
    ventana()._modalEl.dispatchEvent(cierre);
    assert(cierre.defaultPrevented && aviso(), 'Escape o la ✕ de la ventana también avisan');
    $('[data-seguir]').click();
    assert(await cerrada(), 'Seguir cierra y el foco vuelve al menú');
    assert(monedasActuales().guardada === false, 'no guardó');
}

async function yaGuardadas() {
    console.log('  Criterio 14: si ya se guardaron alguna vez, Cancelar cierra sin aviso');
    await abrir();
    await guardarMonedas({ lista: monedasActuales().lista, principal: 'ARS' });
    $('[data-cancelar]').click();
    assert(!aviso() && await cerrada(), 'cierra sin avisar');
}

export const tests = [criterio13, yaGuardadas];
