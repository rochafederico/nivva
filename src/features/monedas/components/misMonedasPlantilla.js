// Spec 007: el esqueleto de la ventana "Mis monedas" (ver el wireframe de flujo.md).
const ERROR = 'No pudimos guardar tus monedas. Intentá de nuevo.';

/** Título, foco en el título (criterio 1), sin pie y a pantalla completa en el teléfono (criterio 2). */
export function prepararVentana(ui) {
    ui.setTitle('Mis monedas');
    ui._focusFirst = () => {};
    ui._modalEl.querySelector('.modal-dialog').classList.add('modal-dialog-scrollable', 'modal-fullscreen-sm-down');
}

export function enfocarTitulo(ui) {
    ui._titleEl.tabIndex = -1;
    ui._titleEl.focus();
}

/** La bajada y la lista (criterio 2), el lugar de Agregar moneda (7) y el error al guardar. */
export function cuerpoMisMonedas() {
    return `
        <fieldset>
            <legend class="fs-6 text-body-secondary mb-3">Elegí con qué monedas cargás tus montos e ingresos.</legend>
            <div class="mb-3" data-principal></div>
            <div class="list-group" data-lista></div>
        </fieldset>
        <div class="mt-3" data-zona></div>
        <p class="text-danger mt-3 mb-0" role="alert" data-error hidden>${ERROR}</p>`;
}
