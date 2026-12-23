// Spec 007, T03: criterio 5 (Hacer principal) y 16 (indicadores del Inicio en la principal).
import { assert, waitFor } from './setup.js';
import StatsIndicators from '../src/features/stats/components/StatsIndicators.js';
import { addIngreso } from '../src/features/ingresos/ingresoRepository.js';
import { borrarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abrir, casilla, cerrada, cerrar, ventana } from './mis-monedas.test.js';

const principal = () => ventana()._modalEl.querySelector('.badge')?.closest('.form-check').querySelector('input').value;
const bloqueada = (id) => casilla(id).getAttribute('aria-disabled') === 'true';
const hacer = (id) => $(`[data-principal="${id}"]`);

async function criterio5() {
    console.log('  Criterio 5: una sola principal, bloqueada; Hacer principal la cambia, la guarda y deja ahí el foco');
    await abrir();
    assert(principal() === 'ARS' && bloqueada('ARS') && !hacer('ARS'), 'arranca en Pesos, sin poder desmarcarla');
    assert(!hacer('USD'), 'una no marcada no tiene Hacer principal');
    casilla('USD').click();
    await waitFor(() => hacer('USD'));
    assert(hacer('USD')?.getAttribute('aria-label') === 'Hacer principal Dólares', 'marcada: aparece con su nombre');
    hacer('USD').click();
    await waitFor(() => monedasActuales().principal === 'USD');
    assert(principal() === 'USD' && document.activeElement === casilla('USD'), 'pasa a Dólares, se guarda y el foco queda en ella');
    assert(bloqueada('USD') && !bloqueada('ARS') && hacer('ARS'), 'Pesos deja de ser principal');
    casilla('ARS').click();
    await waitFor(() => !monedasActuales().lista.find((m) => m.id === 'ARS').elegida);
    assert(!hacer('ARS'), 'al desactivarla desaparece su Hacer principal');
    cerrar();
    await cerrada();
}

async function criterio16() {
    console.log('  Criterio 16: los indicadores usan el signo de la principal y suman solo lo suyo');
    await abrir();
    await addIngreso({ descripcion: 'Sueldo', monto: 1000, moneda: 'ARS', fecha: '2030-02-01' });
    casilla('USD').click();
    await waitFor(() => hacer('USD'));
    hacer('USD').click();
    await waitFor(() => monedasActuales().principal === 'USD');
    cerrar();
    await cerrada();
    assert(monedasActuales().principal === 'USD', 'se guardó la principal');
    const cifras = async () => {
        const indicadores = document.body.appendChild(StatsIndicators({ mes: '2030-02' }));
        await waitFor(() => indicadores.querySelector('.kpi-amount'));
        indicadores.remove();
        return [...indicadores.querySelectorAll('.kpi-amount')].map((el) => el.textContent);
    };
    assert((await cifras()).every((c) => c === 'US$ 0,00'), 'sin nada en Dólares: cero con su signo, sin convertir los pesos');
    await addIngreso({ descripcion: 'Freelance', monto: 50, moneda: 'USD', fecha: '2030-02-02' });
    assert((await cifras())[0] === 'US$ 50,00', 'Ingresos suma solo lo cargado en Dólares');
    await borrarMonedas(); // los demás tests esperan las monedas de una persona nueva
}

export const tests = [criterio5, criterio16];
