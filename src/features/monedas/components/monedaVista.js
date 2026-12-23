// Spec 007, criterios 7 a 11: las vistas "Nueva moneda" y "Editar moneda", que reemplazan a la lista.
import { camposMoneda } from './monedaCampos.js';

const AVISO = 'Tenés cambios sin guardar.';

/** Deja la cabecera como la de la lista: título, sin ← Volver y con la ✕. */
export function cabeceraDeLista(ui) {
    ui.setTitle('Mis monedas');
    ui._modalEl.querySelector('.modal-header [data-volver]')?.remove();
    ui._modalEl.querySelector('.btn-close').hidden = false;
}

function avisoCambios(onSeguir, onDescartar) {
    const aviso = Object.assign(document.createElement('div'), { className: 'alert alert-warning mt-3 mb-0', tabIndex: -1 });
    aviso.setAttribute('role', 'alert');
    aviso.innerHTML = `<p class="mb-2">${AVISO}</p>
        <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-outline-primary" data-seguir>Seguir editando</button>
            <button type="button" class="btn btn-primary" data-descartar>Descartar</button>
        </div>`;
    aviso.querySelector('[data-seguir]').addEventListener('click', onSeguir);
    aviso.querySelector('[data-descartar]').addEventListener('click', onDescartar);
    aviso.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        onSeguir();
    });
    return aviso;
}

/**
 * Muestra la vista en lugar de la lista. `onGuardar(datos, cerrar)` guarda y, si pudo, cierra la vista antes de
 * mover el foco; `onSalir()` devuelve el foco al botón que abrió la vista. Cancelar, ← Volver, Escape y la ✕ vuelven sin guardar (criterio 11).
 */
export function abrirVista(ui, { moneda, lista, enUso, onGuardar, onSalir }) {
    const cuerpo = ui._bodyEl;
    const vista = cuerpo.querySelector('[data-vista-moneda]');
    let campoActivo = null;
    const volverBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn btn-link px-0 me-2', textContent: '← Volver' });
    volverBtn.dataset.volver = '';
    const cerrar = () => {
        ui._modalEl.removeEventListener('hide.bs.modal', alCerrar);
        cabeceraDeLista(ui);
        vista.replaceChildren();
        vista.hidden = true;
        cuerpo.querySelector('[data-vista-lista]').hidden = false;
    };
    const salir = () => { cerrar(); onSalir(); };
    const seguir = () => {
        vista.querySelector('[role="alert"]')?.remove();
        (campoActivo || form.querySelector('input')).focus();
    };
    const volver = () => {
        if (!form.cambiado()) return salir();
        if (vista.querySelector('[role="alert"]')) return;
        const aviso = avisoCambios(seguir, salir);
        vista.append(aviso);
        aviso.focus();
    };
    function alCerrar(e) {
        e.preventDefault();
        volver();
    }
    const form = camposMoneda({
        moneda, lista, enUso, onCancelar: volver,
        onListo: (datos) => onGuardar(datos, cerrar),
    });
    form.addEventListener('focusin', (e) => { if (e.target.matches('input')) campoActivo = e.target; });
    volverBtn.addEventListener('click', volver);
    ui.setTitle(moneda.id ? 'Editar moneda' : 'Nueva moneda');
    ui._titleEl.before(volverBtn);
    ui._modalEl.querySelector('.btn-close').hidden = true;
    ui._modalEl.addEventListener('hide.bs.modal', alCerrar);
    cuerpo.querySelector('[data-vista-lista]').hidden = true;
    vista.replaceChildren(form);
    vista.hidden = false;
    form.querySelector('input').focus();
}
