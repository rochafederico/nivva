// Spec 007, T11: las vistas Nueva moneda y Editar moneda (criterios 7 a 9 y 11) y el error al guardar.
import { assert, waitFor } from './setup.js';
import { getDB } from '../src/shared/database/initDB.js';
import { AJUSTES_STORE } from '../src/shared/database/schema.js';
import { monedasActuales } from '../src/features/monedas/monedasRepository.js';
import { $, abrir, cerrada, cerrar, ventana } from './mis-monedas.test.js';
import { campo, completar } from './mis-monedas-agregar.test.js';

const lista = () => !$('[data-vista-lista]').hidden && $('[data-vista-moneda]').hidden;

const aviso = () => $('[data-vista-moneda] [role="alert"]');
const escape = () => {
    const cierre = new Event('hide.bs.modal', { cancelable: true }); // Escape: el cierre de Bootstrap (keyboard: true)
    ventana()._modalEl.dispatchEvent(cierre);
    return cierre.defaultPrevented;
};

async function vistas() {
    console.log('  Criterios 7 a 9: Nueva moneda reemplaza a la lista; al guardar vuelve con el foco en ella y lo anuncia');
    await abrir();
    $('[data-agregar]').click();
    assert(!lista() && ventana()._titleEl.textContent === 'Nueva moneda' && $('[data-volver]')?.textContent === '← Volver', 'la vista con su título');
    completar('Pesos chilenos', 'CLP$');
    await waitFor(() => lista());
    const id = monedasActuales().lista.at(-1).id;
    assert(document.activeElement?.value === id && $('[data-anuncio]').textContent === 'Agregamos Pesos chilenos.', 'foco en su interruptor y anuncio');
    $(`[data-cambiar="${id}"]`).click();
    assert(ventana()._titleEl.textContent === 'Editar moneda', 'Editar moneda');
    completar('Pesos de Chile', 'CH$');
    await waitFor(() => lista());
    assert(document.activeElement === $(`[data-cambiar="${id}"]`) && $('[data-anuncio]').textContent === 'Guardamos Pesos de Chile.', 'foco en su Editar y anuncio');
    cerrar();
    await cerrada();
}

async function sinCambios() {
    console.log('  Criterio 11: sin escribir nada, Cancelar, ← Volver y Escape vuelven a la lista sin avisar');
    await abrir();
    for (const salir of [() => $('[data-cancelar-campos]').click(), () => $('[data-volver]').click(), escape]) {
        $('[data-agregar]').click();
        assert($('.btn-close').hidden, 'en la vista no está la ✕');
        salir();
        assert(lista() && !aviso() && document.activeElement === $('[data-agregar]'), 'vuelve la lista con el foco en + Agregar moneda');
    }
    assert(ventana()._titleEl.textContent === 'Mis monedas' && !$('[data-volver]') && !$('.btn-close').hidden, 'vuelve la cabecera de la lista');
    cerrar();
    await cerrada();
}

async function conCambios() {
    console.log('  Criterio 11: con algo escrito avisa; Seguir editando o Escape vuelven al campo, Descartar a la lista');
    await abrir();
    $('[data-agregar]').click();
    campo('signo').value = 'CLP$';
    campo('signo').dispatchEvent(new window.Event('input'));
    campo('signo').focus();
    $('[data-volver]').click();
    assert(aviso()?.textContent.includes('Tenés cambios sin guardar.') && document.activeElement === aviso(), 'avisa y el foco va al aviso');
    $('[data-seguir]').click();
    assert(!aviso() && document.activeElement === campo('signo'), 'Seguir editando vuelve al campo donde estaba');
    assert(escape(), 'Escape no cierra la ventana');
    aviso().dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert(!aviso() && document.activeElement === campo('signo'), 'Escape en el aviso hace lo mismo que Seguir editando');
    $('[data-cancelar-campos]').click();
    $('[data-descartar]').click();
    assert(lista() && document.activeElement === $('[data-agregar]') && !monedasActuales().guardada, 'Descartar vuelve sin guardar');
    cerrar();
    await cerrada();
}

async function errorAlGuardar() {
    console.log('  Error: si no se puede guardar, la vista sigue abierta con lo escrito y lo dice');
    await abrir();
    $('[data-agregar]').click();
    const proto = Object.getPrototypeOf(getDB().transaction([AJUSTES_STORE]).objectStore(AJUSTES_STORE));
    const put = proto.put;
    proto.put = () => { throw new Error('sin lugar'); };
    completar('Pesos chilenos', 'CLP$');
    const error = await waitFor(() => $('[data-error]:not([hidden])'));
    proto.put = put;
    assert(error && !lista() && campo('denominacion').value === 'Pesos chilenos', 'sigue la vista con lo escrito');
    cerrar();
    await cerrada();
}

export const tests = [vistas, sinCambios, conCambios, errorAlGuardar];
