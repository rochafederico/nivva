// Spec 007, T02: criterios 1, 2, 3, 4, 6 y 14. Guardar está en mis-monedas-guardar.
import { assert, waitFor } from './setup.js';
import { openSettingsModal } from '../src/layout/dataActions.js';
import { addIngreso, deleteAllIngresos } from '../src/features/ingresos/ingresoRepository.js';
import { deleteDeudas } from '../src/features/deudas/deudaRepository.js';
import { deleteAllGastos } from '../src/features/gastos/gastoRepository.js';
import { abrirMisMonedas } from '../src/features/monedas/components/MisMonedas.js';
import { borrarMonedas, cargarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';

export const ventana = () => document.querySelector('#mis-monedas-modal');
export const $ = (sel) => ventana()._modalEl.querySelector(sel);
export const casilla = (id) => $(`#moneda-${id}`);
export const marcadas = () => [...ventana()._modalEl.querySelectorAll('input:checked')].map((c) => c.value).join();
export const abierta = () => ventana()?._modalEl.classList.contains('show');
export let opener = null;

export async function abrir({ ingreso } = {}) {
    await new Promise((r) => setTimeout(r, 150)); // deja pasar el foco diferido de ventanas de otros tests
    await deleteDeudas();
    await deleteAllGastos();
    await deleteAllIngresos();
    await borrarMonedas();
    if (ingreso) await addIngreso({ descripcion: 'Sueldo', monto: 10, moneda: ingreso, fecha: '2026-11-01' });
    await cargarMonedas();
    opener = document.body.appendChild(document.createElement('button'));
    await abrirMisMonedas(opener);
}

export async function cerrada() {
    await waitFor(() => !abierta() && document.activeElement === opener);
    return !abierta() && document.activeElement === opener;
}

async function criterios1a3() {
    console.log('  Criterios 1 a 3: título con foco, bajada, lista, lo marcado de entrada y Mis datos');
    await abrir();
    assert(ventana()._titleEl.textContent === 'Mis monedas' && document.activeElement === ventana()._titleEl, 'título con foco');
    assert($('legend').textContent === 'Elegí con qué monedas cargás tus montos.', 'bajada como legend');
    const nombres = [...ventana()._modalEl.querySelectorAll('label')].map((l) => l.textContent.replace('Principal', '').trim());
    assert(nombres.join(' · ') === 'Pesos ($) · Dólares (US$) · Euros (€) · Reales (R$)', 'lista en orden');
    assert(marcadas() === 'ARS', 'persona nueva: solo Pesos');
    $('[data-cancelar]').click();
    $('[data-seguir]').click(); // el aviso del criterio 13 está en mis-monedas-salir
    await cerrada();
    await abrir({ ingreso: 'ARS' });
    assert(marcadas() === 'ARS,USD', 'ya usaba: Pesos y Dólares');
    $('[data-cancelar]').click();
    await cerrada();
    openSettingsModal(opener);
    assert(document.querySelector('#settings-data-modal')._titleEl.textContent === 'Mis datos', 'Configuración se llama Mis datos');
    document.querySelector('#settings-data-modal').close();
}

async function criterios4y14() {
    console.log('  Criterios 4 y 14: marcar no guarda; Cancelar cierra sin guardar');
    await abrir({ ingreso: 'ARS' });
    casilla('EUR').click();
    assert(marcadas() === 'ARS,USD,EUR', 'la casilla cambia');
    $('[data-cancelar]').click();
    assert(await cerrada(), 'Cancelar cierra y el foco vuelve al menú');
    assert(monedasActuales().lista.find((m) => m.id === 'EUR').elegida === false, 'no guardó');
    await abrirMisMonedas(opener);
    assert(marcadas() === 'ARS,USD', 'al volver a abrir, lo de antes');
    // Escape lo resuelve el modal de Bootstrap (keyboard: true), que en happy-dom no corre: se valida a mano.
    $('[data-cancelar]').click();
    await cerrada();
}

async function criterio6() {
    console.log('  Criterio 6: una moneda en uso queda marcada y bloqueada, con su ayuda');
    await abrir({ ingreso: 'EUR' });
    const euros = casilla('EUR');
    const ayuda = document.getElementById(euros.getAttribute('aria-describedby'));
    assert(euros.checked && euros.getAttribute('aria-disabled') === 'true', 'marcada y bloqueada');
    assert(ayuda?.textContent === 'La usás en lo que ya cargaste.', 'ayuda asociada');
    const candados = [...ventana()._modalEl.querySelectorAll('.bi-lock-fill')].map((i) => i.closest('.form-check').querySelector('input').value);
    assert(candados.join() === 'ARS,EUR', 'candado en la principal y en la que está en uso, no en las demás');
    assert(ventana()._modalEl.querySelector('.modal-dialog-scrollable'), 'la lista scrollea y el pie queda a la vista');
    $('[data-cancelar]').click();
    await cerrada();
}

export const tests = [criterios1a3, criterios4y14, criterio6];
