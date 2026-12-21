// Spec 007, criterios 7 a 10: los campos Nombre y Signo para agregar o cambiar una moneda.
import { escapar } from './misMonedasFila.js';

const elCampo = (form, name) => form.querySelector(`#moneda-campo-${name}`);
const ERRORES = { denominacion: 'Escribí el nombre.', signo: 'Escribí el signo.', repetido: 'Ya tenés una moneda con ese nombre.' };

// "search" en el name: Safari en iOS no ofrece autorrellenar contactos ahí, aunque la etiqueta diga Nombre.
function campo(name, label, valor, max, ayuda) {
    const id = `moneda-campo-${name}`;
    return `
        <div class="mb-3">
            <label class="form-label" for="${id}">${label}</label>
            <input class="form-control" id="${id}" name="${name}-search" maxlength="${max}" value="${escapar(valor)}"
                autocomplete="off" aria-describedby="${id}-ayuda">
            <div class="invalid-feedback" id="${id}-error"></div>
            <div class="form-text" id="${id}-ayuda">${ayuda}</div>
        </div>`;
}

function marcar(form, name, texto) {
    const input = elCampo(form, name);
    form.querySelector(`#${input.id}-error`).textContent = texto;
    input.classList.toggle('is-invalid', Boolean(texto));
    input.setAttribute('aria-invalid', String(Boolean(texto)));
    input.setAttribute('aria-describedby', `${texto ? `${input.id}-error ` : ''}${input.id}-ayuda`);
}

/** `moneda` vacía para agregar o la que se cambia; `lista`, para no repetir el nombre de otra (criterio 10). */
export function camposMoneda({ moneda, lista, onListo, onCancelar }) {
    const nombres = new Set(lista.filter((m) => m.id !== moneda.id).map((m) => m.nombre.toLocaleLowerCase('es')));
    const form = Object.assign(document.createElement('form'), { noValidate: true, onchange: (e) => e.stopPropagation() }); // no son casillas
    form.innerHTML = `
        ${campo('denominacion', 'Nombre', moneda.nombre || '', 20, 'Por ejemplo: Pesos chilenos')}
        ${campo('signo', 'Signo', moneda.signo || '', 4, 'Por ejemplo: CLP$')}
        <div class="d-flex flex-wrap gap-2">
            <button type="submit" class="btn btn-primary">${moneda.id ? 'Modificar' : 'Agregar'}</button>
            <button type="button" class="btn btn-outline-secondary" data-cancelar-campos>Cancelar</button>
        </div>`;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = elCampo(form, 'denominacion').value.trim();
        const signo = elCampo(form, 'signo').value.trim();
        const repetido = nombres.has(nombre.toLocaleLowerCase('es'));
        const errores = { denominacion: !nombre ? ERRORES.denominacion : repetido ? ERRORES.repetido : '', signo: signo ? '' : ERRORES.signo };
        Object.entries(errores).forEach(([name, texto]) => marcar(form, name, texto));
        const primero = Object.keys(errores).find((name) => errores[name]);
        if (primero) elCampo(form, primero).focus();
        else onListo({ nombre, signo });
    });
    form.querySelector('[data-cancelar-campos]').addEventListener('click', onCancelar);
    return form;
}
