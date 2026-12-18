// Spec 007: el esqueleto de la ventana "Mis monedas" (ver el wireframe de flujo.md).
const ERROR = 'No pudimos guardar tus monedas. Intentá de nuevo.';

/** Título, foco en el título (criterio 1) y lista con scroll propio, para que el pie quede siempre a la vista. */
export function prepararVentana(ui) {
    ui.setTitle('Mis monedas');
    ui._focusFirst = () => {};
    ui._modalEl.querySelector('.modal-dialog').classList.add('modal-dialog-scrollable');
}

export function enfocarTitulo(ui) {
    ui._titleEl.tabIndex = -1;
    ui._titleEl.focus();
}

/** La bajada y la lista (criterio 2), el lugar de Agregar moneda (7) y el error al guardar. */
export function cuerpoMisMonedas() {
    return `
        <fieldset>
            <legend class="fs-6 text-body-secondary mb-3">Elegí con qué monedas cargás tus montos.</legend>
            <div class="list-group" data-lista></div>
        </fieldset>
        <div class="mt-3" data-zona></div>
        <p class="text-danger mt-3 mb-0" role="alert" data-error hidden>${ERROR}</p>
        <div data-aviso></div>`;
}

export function pieMisMonedas() {
    const pie = document.createElement('div');
    pie.className = 'd-flex flex-wrap gap-2 justify-content-end';
    pie.innerHTML = `
        <button type="button" class="btn btn-primary" data-guardar>Guardar</button>
        <button type="button" class="btn btn-outline-secondary" data-cancelar>Cancelar</button>`;
    return pie;
}
