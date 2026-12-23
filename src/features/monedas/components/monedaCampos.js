// Spec 007, criterios 7 a 10: los campos Nombre y Signo, con su vista previa, para agregar o editar una moneda.
import { escapar } from './misMonedasFila.js';

const elCampo = (form, name) => form.querySelector(`#moneda-campo-${name}`);
const ERRORES = { denominacion: 'Escribí el nombre.', signo: 'Escribí el signo.', repetido: 'Ya tenés una moneda con ese nombre.',
    signoRepetido: 'Ya tenés una moneda con ese signo.' };
const EN_USO = 'Lo que ya cargaste se va a ver con el nombre y el signo nuevos.';
const clave = (texto) => texto.toLocaleLowerCase('es');
const previa = (signo) => `Así se ve: ${signo} 1.500,00`;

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

/**
 * `moneda` vacía para agregar o la que se edita; `lista`, para no repetir el nombre ni el signo de otra (criterio 10);
 * `enUso`, para avisar que lo cargado cambia (criterio 9). `form.cambiado()` dice si se escribió algo (criterio 11).
 */
export function camposMoneda({ moneda, lista, enUso, onListo, onCancelar }) {
    const otras = lista.filter((m) => m.id !== moneda.id);
    const nombres = new Set(otras.map((m) => clave(m.nombre)));
    const signos = new Set(otras.map((m) => clave(m.signo)));
    const form = Object.assign(document.createElement('form'), { noValidate: true, onchange: (e) => e.stopPropagation() }); // no son interruptores
    form.innerHTML = `
        ${enUso ? `<div class="alert alert-info">${EN_USO}</div>` : ''}
        ${campo('denominacion', 'Nombre', moneda.nombre || '', 20, 'Por ejemplo: Pesos chilenos')}
        ${campo('signo', 'Signo', moneda.signo || '', 4, 'Por ejemplo: CLP$')}
        <p class="mb-3" data-vista-previa>${escapar(previa(moneda.signo || ''))}</p>
        <div class="d-flex flex-wrap gap-2 justify-content-end">
            <button type="button" class="btn btn-outline-primary" data-cancelar-campos>Cancelar</button>
            <button type="submit" class="btn btn-primary">Guardar</button>
        </div>`;
    const valores = () => [elCampo(form, 'denominacion').value, elCampo(form, 'signo').value].join('\n');
    const inicial = valores();
    form.cambiado = () => valores() !== inicial;
    elCampo(form, 'signo').addEventListener('input', (e) => {
        form.querySelector('[data-vista-previa]').textContent = previa(e.target.value.trim());
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = elCampo(form, 'denominacion').value.trim();
        const signo = elCampo(form, 'signo').value.trim();
        const errores = {
            denominacion: !nombre ? ERRORES.denominacion : nombres.has(clave(nombre)) ? ERRORES.repetido : '',
            signo: !signo ? ERRORES.signo : signos.has(clave(signo)) ? ERRORES.signoRepetido : '',
        };
        Object.entries(errores).forEach(([name, texto]) => marcar(form, name, texto));
        const primero = Object.keys(errores).find((name) => errores[name]);
        if (primero) elCampo(form, primero).focus();
        else onListo({ nombre, signo });
    });
    form.querySelector('[data-cancelar-campos]').addEventListener('click', onCancelar);
    return form;
}
