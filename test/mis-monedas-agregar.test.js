// Spec 007, T04: criterios 7 a 10, agregar y cambiar monedas, con errores.
import { borrarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { assert, waitFor } from './setup.js';
import { formatMoneda } from '../src/shared/config/monedas.js';
import { $, abrir, casilla, cerrada, cerrar, ventana } from './mis-monedas.test.js';

const campo = (name) => $(`[data-zona] #moneda-campo-${name}`);
const etiquetas = () => [...ventana()._modalEl.querySelectorAll('[data-lista] label')].map((l) => l.textContent.replace('Principal', '').trim());
const error = (name) => document.getElementById(`moneda-campo-${name}-error`).textContent;

function completar(nombre, signo, { enter = false } = {}) {
    campo('denominacion').value = nombre;
    campo('signo').value = signo;
    if (enter) $('[data-zona] form').dispatchEvent(new window.Event('submit', { cancelable: true })); // Enter (happy-dom no lo simula)
    else $('[data-zona] [type="submit"]').click();
}

async function criterios7y8() {
    console.log('  Criterios 7 y 8: Agregar moneda abre Nombre y Signo; agregar la suma al final, marcada');
    await abrir();
    $('[data-agregar]').click();
    assert(document.activeElement === campo('denominacion'), 'el foco va a Nombre');
    const ayudas = ['denominacion', 'signo'].map((n) => document.getElementById(campo(n).getAttribute('aria-describedby')).textContent);
    assert(ayudas.join(' · ') === 'Por ejemplo: Pesos chilenos · Por ejemplo: CLP$', 'ayudas de la spec');
    assert(campo('denominacion').maxLength === 20 && campo('signo').maxLength === 4, 'Nombre hasta 20 y Signo hasta 4');
    completar('Pesos chilenos', 'CLP', { enter: true });
    await waitFor(() => monedasActuales().lista.length === 5);
    assert(etiquetas().at(-1) === 'Pesos chilenos (CLP)' && !campo('denominacion'), 'al final de la lista y se cierran los campos');
    const nueva = document.activeElement;
    assert(nueva?.checked && nueva.value.startsWith('propia-') && $('[data-agregar]'), 'activada y con el foco en su interruptor');
    assert(monedasActuales().lista.at(-1).nombre === 'Pesos chilenos', 'se guardó en el momento');
    cerrar();
    await cerrada();
}

async function criterio9() {
    console.log('  Criterio 9: Editar trae lo que tiene y muestra lo nuevo, también en las cifras');
    await abrir();
    $('[data-cambiar="USD"]').click();
    assert(campo('denominacion').value === 'Dólares' && campo('signo').value === 'US$' && $('[data-zona] [type="submit"]').textContent === 'Modificar', 'viene con lo que tiene y dice Modificar');
    campo('signo').value = 'USD'; campo('signo').dispatchEvent(new window.Event('change', { bubbles: true }));
    assert(!monedasActuales().guardada, 'escribir en los campos no cambia ni guarda los interruptores');
    completar('Dólares', 'U$S');
    await waitFor(() => monedasActuales().guardada);
    assert(etiquetas()[1] === 'Dólares (U$S)' && document.activeElement === casilla('USD'), 'la lista muestra lo nuevo');
    cerrar();
    await cerrada();
    assert(formatMoneda(10, 'USD') === 'U$S 10,00', 'las cifras usan el signo nuevo');
    await borrarMonedas(); // los demás tests esperan las monedas de una persona nueva
}

async function criterio10() {
    console.log('  Criterio 10: vacíos o nombre repetido no se agregan y dicen qué falta');
    await abrir();
    $('[data-agregar]').click();
    completar(' ', '');
    assert(error('denominacion') === 'Escribí el nombre.' && error('signo') === 'Escribí el signo.', 'cada campo dice qué le falta');
    assert(campo('denominacion').getAttribute('aria-invalid') === 'true' && document.activeElement === campo('denominacion'), 'foco en el primero con error');
    completar('pesos', 'P');
    assert(error('denominacion') === 'Ya tenés una moneda con ese nombre.' && error('signo') === '', 'nombre repetido, sin importar mayúsculas');
    assert(etiquetas().length === 4, 'no se agregó nada');
    $('[data-zona] [data-cancelar-campos]').click();
    assert(document.activeElement === $('[data-agregar]'), 'Cancelar vuelve a Agregar moneda');
    cerrar();
    await cerrada();
}

export const tests = [criterios7y8, criterio9, criterio10];
