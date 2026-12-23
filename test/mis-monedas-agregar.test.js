// Spec 007, T04 y T11: criterios 7 a 10, agregar y editar monedas, con su vista previa y errores.
import { addIngreso } from '../src/features/ingresos/ingresoRepository.js';
import { borrarMonedas, guardarMonedas, monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { abrirMisMonedas } from '../src/features/monedas/components/MisMonedas.js';
import { assert, waitFor } from './setup.js';
import { formatMoneda } from '../src/shared/config/monedas.js';
import { $, abrir, cerrada, cerrar, opener, ventana } from './mis-monedas.test.js';

const VISTA = '[data-vista-moneda]';
export const campo = (name) => $(`${VISTA} #moneda-campo-${name}`);
const etiquetas = () => [...ventana()._modalEl.querySelectorAll('[data-lista] label')].map((l) => l.textContent.trim());
const error = (name) => document.getElementById(`moneda-campo-${name}-error`).textContent;

export function completar(nombre, signo, { enter = false } = {}) {
    campo('denominacion').value = nombre;
    campo('signo').value = signo;
    campo('signo').dispatchEvent(new window.Event('input'));
    if (enter) $(`${VISTA} form`).dispatchEvent(new window.Event('submit', { cancelable: true })); // Enter (happy-dom no lo simula)
    else $(`${VISTA} [type="submit"]`).click();
}

async function criterios7y8() {
    console.log('  Criterios 7 y 8: Agregar moneda pide Nombre y Signo, con vista previa; guardar la suma al final, activada');
    await abrir();
    $('[data-agregar]').click();
    assert(document.activeElement === campo('denominacion'), 'el foco va a Nombre');
    const ayudas = ['denominacion', 'signo'].map((n) => document.getElementById(campo(n).getAttribute('aria-describedby')).textContent);
    assert(ayudas.join(' · ') === 'Por ejemplo: Pesos chilenos · Por ejemplo: CLP$', 'ayudas de la spec');
    assert(campo('denominacion').maxLength === 20 && campo('signo').maxLength === 4, 'Nombre hasta 20 y Signo hasta 4');
    const botones = [...$(`${VISTA} form`).querySelectorAll('button')].map((b) => b.textContent.trim());
    assert(botones.join() === 'Cancelar,Guardar', 'abajo Cancelar y Guardar');
    campo('signo').value = 'CLP$';
    campo('signo').dispatchEvent(new window.Event('input'));
    assert($('[data-vista-previa]').textContent === 'Así se ve: CLP$ 1.500,00', 'la vista previa usa el signo escrito');
    completar('Pesos chilenos', 'CLP$', { enter: true });
    await waitFor(() => monedasActuales().lista.length === 5);
    assert(etiquetas().at(-1) === 'Pesos chilenos (CLP$)' && !campo('denominacion'), 'se guardó al final de la lista');
    const nueva = document.activeElement;
    assert(nueva?.checked && nueva.value.startsWith('propia-'), 'activada y con el foco en su interruptor');
    cerrar();
    await cerrada();
}

async function criterio9() {
    console.log('  Criterio 9: solo las propias tienen Editar, que trae lo que tiene y avisa si está en uso');
    await abrir();
    assert(!$('[data-cambiar]'), 'Pesos, Dólares, Euros y Reales no tienen Editar');
    cerrar();
    await cerrada();
    const id = 'propia-chile';
    await guardarMonedas({ lista: [...monedasActuales().lista, { id, nombre: 'Pesos chilenos', signo: 'CLP$', elegida: true }], principal: 'ARS' });
    await addIngreso({ descripcion: 'Venta', monto: 10, moneda: id, fecha: '2026-11-01' });
    await abrirMisMonedas(opener);
    $(`[data-cambiar="${id}"]`).click();
    assert(campo('denominacion').value === 'Pesos chilenos' && campo('signo').value === 'CLP$', 'viene con lo que tiene');
    assert($(`${VISTA} .alert-info`)?.textContent === 'Lo que ya cargaste se va a ver con el nombre y el signo nuevos.', 'avisa que lo cargado cambia');
    campo('signo').dispatchEvent(new window.Event('change', { bubbles: true }));
    completar('Pesos de Chile', 'CH$');
    await waitFor(() => etiquetas().at(-1) === 'Pesos de Chile (CH$)');
    assert(formatMoneda(10, id) === 'CH$ 10,00', 'las cifras usan el signo nuevo');
    cerrar();
    await cerrada();
    await borrarMonedas(); // los demás tests esperan las monedas de una persona nueva
}

async function criterio10() {
    console.log('  Criterio 10: vacíos, o nombre o signo repetidos, no se guardan y dicen qué falta');
    await abrir();
    $('[data-agregar]').click();
    completar(' ', '');
    assert(error('denominacion') === 'Escribí el nombre.' && error('signo') === 'Escribí el signo.', 'cada campo dice qué le falta');
    assert(campo('denominacion').getAttribute('aria-invalid') === 'true' && document.activeElement === campo('denominacion'), 'foco en el primero con error');
    completar('pesos', 'P');
    assert(error('denominacion') === 'Ya tenés una moneda con ese nombre.' && error('signo') === '', 'nombre repetido, sin importar mayúsculas');
    completar('Pesos chilenos', 'us$');
    assert(error('signo') === 'Ya tenés una moneda con ese signo.' && document.activeElement === campo('signo'), 'signo repetido');
    assert(monedasActuales().guardada === false, 'no se guardó nada');
    $(`${VISTA} [data-cancelar-campos]`).click();
    $('[data-descartar]').click();
    assert(document.activeElement === $('[data-agregar]'), 'Cancelar y Descartar vuelven a + Agregar moneda');
    cerrar();
    await cerrada();
}

export const tests = [criterios7y8, criterio9, criterio10];
