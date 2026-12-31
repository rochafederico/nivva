// Orden mobile first del formulario de ingreso: Descripción, Monto y Moneda en una fila, Fecha y botones.
export function ordenarIngresoForm(appForm) {
    const formEl = appForm.querySelector('form');
    const [descripcion, monto, moneda, fecha] = ['descripcion', 'monto', 'moneda', 'fecha']
        .map((name) => appForm.querySelector(`[data-field-name="${name}"]`));
    const botones = formEl?.lastElementChild;
    if (!formEl || !descripcion || !monto || !moneda || !fecha || !botones) return;

    const fila = document.createElement('div');
    fila.className = 'row g-2 align-items-start ingreso-monto-row';
    monto.className = 'mb-0 col-8 align-self-start';
    moneda.className = 'mb-0 col-4 align-self-start';
    fila.append(monto, moneda);
    formEl.replaceChildren(descripcion, fila, fecha, botones);
}
