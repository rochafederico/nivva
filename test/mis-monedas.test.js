// Spec 007, T02 y T09: criterios 1 a 4 y 6. Cerrar y el error al guardar están en mis-monedas-guardar.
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

/** Criterio 13: lo que hace la ✕ (data-bs-dismiss), que en happy-dom no corre porque no hay Bootstrap. */
export const cerrar = () => ventana().close();

export async function cerrada() {
    await waitFor(() => !abierta() && document.activeElement === opener);
    return !abierta() && document.activeElement === opener;
}

async function criterios1a3() {
    console.log('  Criterios 1 a 3: título con foco, bajada, lista, lo marcado de entrada y Mis datos');
    await abrir();
    assert(ventana()._titleEl.textContent === 'Mis monedas' && document.activeElement === ventana()._titleEl, 'título con foco');
    assert($('legend').textContent === 'Elegí con qué monedas cargás tus montos e ingresos.', 'bajada como legend');
    const nombres = [...ventana()._modalEl.querySelectorAll('[data-lista] label')].map((l) => l.textContent.trim());
    assert(nombres.join(' · ') === 'Pesos ($) · Dólares (US$) · Euros (€) · Reales (R$)', 'lista en orden');
    assert(marcadas() === 'ARS', 'persona nueva: solo Pesos');
    cerrar();
    await cerrada();
    await abrir({ ingreso: 'ARS' });
    assert(marcadas() === 'ARS,USD', 'ya usaba: Pesos y Dólares');
    cerrar();
    await cerrada();
    openSettingsModal(opener);
    assert(document.querySelector('#settings-data-modal')._titleEl.textContent === 'Mis datos', 'Configuración se llama Mis datos');
    document.querySelector('#settings-data-modal').close();
}

async function criterio4() {
    console.log('  Criterio 4: activar un interruptor guarda en el momento y el foco queda en él');
    await abrir({ ingreso: 'ARS' });
    assert(casilla('EUR').getAttribute('role') === 'switch', 'es un interruptor');
    assert(document.getElementById('moneda-ARS-ayuda').textContent === 'No la podés quitar: la usás en lo que ya cargaste.', 'en uso y principal: dice solo lo del uso');
    casilla('EUR').click();
    await waitFor(() => monedasActuales().guardada);
    assert(monedasActuales().lista.find((m) => m.id === 'EUR').elegida, 'guardó sin tocar nada más');
    assert(marcadas() === 'ARS,USD,EUR' && document.activeElement === casilla('EUR'), 'activado y con el foco');
    cerrar();
    await cerrada();
    await abrirMisMonedas(opener);
    assert(marcadas() === 'ARS,USD,EUR', 'al volver a abrir, sigue activado');
    casilla('EUR').click();
    await waitFor(() => !monedasActuales().lista.find((m) => m.id === 'EUR').elegida);
    assert(marcadas() === 'ARS,USD', 'desactivar también guarda');
    cerrar();
    await cerrada();
}

async function criterio6() {
    console.log('  Criterio 6: una moneda en uso queda activada y bloqueada, dice por qué y se ve como las demás');
    await abrir({ ingreso: 'EUR' });
    const euros = casilla('EUR');
    const ayuda = document.getElementById(euros.getAttribute('aria-describedby'));
    assert(euros.checked && euros.getAttribute('aria-disabled') === 'true', 'activada y bloqueada');
    assert(ayuda?.textContent === 'No la podés quitar: la usás en lo que ya cargaste.', 'ayuda asociada');
    assert(euros.className === casilla('USD').className, 'mismo contraste que las demás, sin otra marca');
    assert(ventana()._modalEl.querySelector('.modal-dialog-scrollable.modal-fullscreen-sm-down'), 'scrollea y en el teléfono ocupa toda la pantalla');
    assert(!ventana()._modalEl.querySelector('.modal-footer'), 'sin pie de botones');
    cerrar();
    await cerrada();
}

export const tests = [criterios1a3, criterio4, criterio6];
