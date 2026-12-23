// Spec 007, T03 y T10: criterio 5 (Moneda principal), 15 (indicadores en la principal) y 16 (aclaración).
import { assert, waitFor } from './setup.js';
import StatsIndicators from '../src/features/stats/components/StatsIndicators.js';
import { addIngreso } from '../src/features/ingresos/ingresoRepository.js';
import { borrarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abrir, casilla, cerrada, cerrar } from './mis-monedas.test.js';

const campo = () => $('[data-moneda-principal]');
const opciones = () => [...campo().options].map((o) => o.textContent).join();
const ayuda = (id) => document.getElementById(casilla(id).getAttribute('aria-describedby'))?.textContent;
const elegir = (id) => {
    campo().value = id;
    campo().dispatchEvent(new window.Event('change', { bubbles: true }));
};

async function criterio5() {
    console.log('  Criterio 5: Moneda principal ofrece las activadas, guarda al elegir y la principal no se apaga');
    await abrir();
    assert(document.querySelector(`label[for="${campo().id}"]`).textContent === 'Moneda principal', 'campo con su etiqueta');
    assert(document.getElementById(campo().getAttribute('aria-describedby')).textContent === 'Es la que ves en el Inicio.', 'ayuda');
    assert(campo().value === 'ARS' && opciones() === 'Pesos', 'arranca en Pesos y ofrece solo las activadas');
    assert(casilla('ARS').getAttribute('aria-disabled') === 'true' && ayuda('ARS') === 'No la podés quitar: es la principal.', 'la principal dice por qué');
    casilla('USD').click();
    await waitFor(() => opciones() === 'Pesos,Dólares');
    elegir('USD');
    await waitFor(() => monedasActuales().principal === 'USD');
    assert(campo().value === 'USD' && document.activeElement === campo(), 'se guarda y el foco queda en el campo');
    assert(ayuda('USD') === 'No la podés quitar: es la principal.' && !casilla('ARS').hasAttribute('aria-disabled'), 'Pesos se puede apagar');
    casilla('ARS').click();
    await waitFor(() => opciones() === 'Dólares');
    assert(!$('.badge') && !$('.bi-lock-fill') && !$('[data-principal] button'), 'sin etiqueta, candado ni Hacer principal');
    cerrar();
    await cerrada();
}

async function criterios15y16() {
    console.log('  Criterios 15 y 16: los indicadores suman solo la principal y aclaran si hay otras monedas');
    await abrir();
    await addIngreso({ descripcion: 'Sueldo', monto: 1000, moneda: 'ARS', fecha: '2030-02-01' });
    const indicadores = async () => {
        const el = document.body.appendChild(StatsIndicators({ mes: '2030-02' }));
        await waitFor(() => el.querySelector('.kpi-amount'));
        el.remove();
        return { cifras: [...el.querySelectorAll('.kpi-amount')].map((c) => c.textContent), nota: el.querySelector('[data-aclaracion]')?.textContent };
    };
    assert((await indicadores()).nota === undefined, 'todo en la principal: sin aclaración');
    casilla('USD').click();
    await waitFor(() => opciones() === 'Pesos,Dólares');
    elegir('USD');
    await waitFor(() => monedasActuales().principal === 'USD');
    cerrar();
    await cerrada();
    const enDolares = await indicadores();
    assert(enDolares.cifras.every((c) => c === 'US$ 0,00'), 'sin nada en Dólares: cero con su signo, sin convertir los pesos');
    assert(enDolares.nota === 'Solo se suma lo cargado en Dólares.', 'aclara que los pesos no se suman');
    await addIngreso({ descripcion: 'Freelance', monto: 50, moneda: 'USD', fecha: '2030-02-02' });
    assert((await indicadores()).cifras[0] === 'US$ 50,00', 'Ingresos suma solo lo cargado en Dólares');
    await borrarMonedas(); // los demás tests esperan las monedas de una persona nueva
}

export const tests = [criterio5, criterios15y16];
