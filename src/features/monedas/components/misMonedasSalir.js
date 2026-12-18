// Spec 007, criterio 13: el aviso al salir de "Mis monedas" sin haberlas configurado nunca.
const AVISO = 'La moneda va a quedar en pesos. La podés cambiar después.';

/**
 * Maneja Cancelar, Escape y la ✕. Si `debeAvisar()`, muestra el aviso al pie de la lista en lugar de cerrar.
 * @returns {{ salir: () => void, reiniciar: () => void }}
 */
export function salidaMisMonedas(ui, debeAvisar) {
    let saliendo = false;
    const zona = () => ui._bodyEl.querySelector('[data-aviso]');
    const volver = () => {
        zona().replaceChildren();
        ui._footerEl.querySelector('[data-cancelar]').focus();
    };
    const seguir = () => {
        saliendo = true;
        ui.close();
    };
    function avisar() {
        zona().innerHTML = `
            <div class="alert alert-warning mt-3 mb-0" role="alert" tabindex="-1">
                <p class="mb-2">${AVISO}</p>
                <div class="d-flex flex-wrap gap-2">
                    <button type="button" class="btn btn-primary" data-seguir>Seguir</button>
                    <button type="button" class="btn btn-outline-secondary" data-volver>Volver</button>
                </div>
            </div>`;
        const aviso = zona().firstElementChild;
        aviso.querySelector('[data-seguir]').addEventListener('click', seguir);
        aviso.querySelector('[data-volver]').addEventListener('click', volver);
        aviso.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            e.preventDefault();
            e.stopPropagation();
            volver();
        });
        aviso.focus();
    }
    // Escape y la ✕ pasan por el cierre de Bootstrap: si hay que avisar, se frena.
    ui._modalEl.addEventListener('hide.bs.modal', (e) => {
        if (saliendo || !debeAvisar()) return;
        e.preventDefault();
        if (!zona().firstElementChild) avisar();
    });
    return {
        salir: () => (saliendo || !debeAvisar() ? seguir() : avisar()),
        reiniciar: () => {
            saliendo = false;
        },
    };
}
