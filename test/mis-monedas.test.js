// Spec 007, T02: criterios 1, 2, 3, 4, 6 y 14. Guardar va en mis-monedas-guardar.
import { assert, waitFor } from './setup.js';
import { openSettingsModal } from '../src/layout/dataActions.js';
import { addIngreso, deleteAllIngresos } from '../src/features/ingresos/ingresoRepository.js';
import { deleteDeudas } from '../src/features/deudas/deudaRepository.js';
import { deleteAllGastos } from '../src/features/gastos/gastoRepository.js';
import { borrarMonedas, cargarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';

export const $ = (sel) => document.querySelector(sel);
export const titulo = () => $('#settings-data-modal')._titleEl;
export const casilla = (id) => $(`#moneda-${id}`);
export const marcadas = () => [...document.querySelectorAll('mis-monedas input:checked')].map((c) => c.value).join();

export async function abrir({ ingreso } = {}) {
    await deleteDeudas();
    await deleteAllGastos();
    await deleteAllIngresos();
    await borrarMonedas();
    if (ingreso) await addIngreso({ descripcion: 'Sueldo', monto: 10, moneda: ingreso, fecha: '2026-11-01' });
    await cargarMonedas();
    openSettingsModal(document.body.appendChild(document.createElement('button')));
    await waitFor(() => document.activeElement?.id === 'settings-monedas');
    $('#settings-monedas').click();
    await waitFor(() => !$('mis-monedas').hidden);
}

async function criterios1a3() {
    console.log('  Criterios 1 a 3: botón, título con foco, bajada, lista y lo marcado de entrada');
    await abrir();
    assert(titulo().textContent === 'Mis monedas' && document.activeElement === titulo(), 'título con foco');
    assert($('mis-monedas legend').textContent === 'Elegí con qué monedas cargás tus montos.', 'bajada como legend');
    const nombres = [...document.querySelectorAll('mis-monedas label')].map((l) => l.textContent.replace('Principal', '').trim());
    assert(nombres.join(' · ') === 'Pesos ($) · Dólares (US$) · Euros (€) · Reales (R$)', 'lista en orden');
    assert(marcadas() === 'ARS' && $('#settings-export').closest('[hidden]'), 'persona nueva: solo Pesos, sin Configuración');
    $('mis-monedas [data-cancelar]').click();
    await abrir({ ingreso: 'ARS' });
    assert(marcadas() === 'ARS,USD', 'ya usaba: Pesos y Dólares');
    $('mis-monedas [data-cancelar]').click();
}

async function criterios4y14() {
    console.log('  Criterios 4 y 14: marcar no guarda; Cancelar y Escape vuelven sin guardar');
    await abrir();
    casilla('EUR').click();
    assert(marcadas() === 'ARS,EUR', 'la casilla cambia');
    $('mis-monedas [data-cancelar]').click();
    assert(titulo().textContent === 'Configuración' && document.activeElement === $('#settings-monedas'), 'vuelve con el foco');
    assert(monedasActuales().lista.find((m) => m.id === 'EUR').elegida === false, 'no guardó');
    $('#settings-monedas').click();
    await waitFor(() => !$('mis-monedas').hidden);
    casilla('EUR').click();
    const escape = new Event('hide.bs.modal', { cancelable: true });
    $('#settings-data-modal')._modalEl.dispatchEvent(escape);
    assert(escape.defaultPrevented && titulo().textContent === 'Configuración', 'Escape vuelve sin cerrar todo');
    assert(document.activeElement === $('#settings-monedas') && !monedasActuales().guardada, 'foco y sin guardar');
}

async function criterio6() {
    console.log('  Criterio 6: una moneda en uso queda marcada y bloqueada, con su ayuda');
    await abrir({ ingreso: 'EUR' });
    const euros = casilla('EUR');
    const ayuda = document.getElementById(euros.getAttribute('aria-describedby'));
    assert(euros.checked && euros.disabled, 'marcada y bloqueada');
    assert(ayuda?.textContent === 'La usás en lo que ya cargaste.', 'ayuda asociada');
    $('mis-monedas [data-cancelar]').click();
}

export const tests = [criterios1a3, criterios4y14, criterio6];
