// Disposición del formulario de un monto: los tres campos en una fila y, en línea, los botones al pie.
export function ordenarCampos(appForm) {
    const formEl = appForm.querySelector('form');
    if (!formEl) return;

    const fieldsRow = document.createElement('div');
    fieldsRow.className = 'row g-2 align-items-start';
    const fieldNames = ['monto', 'moneda', 'vencimiento'];
    const fields = fieldNames.map(fieldName => formEl.querySelector(`[data-field-name="${fieldName}"]`));
    if (fields.some(field => field === null)) return;
    fields.forEach(field => {
        field.classList.add('col-12', 'col-md-4');
        fieldsRow.appendChild(field);
    });

    formEl.insertBefore(fieldsRow, formEl.firstChild);

    const actionRow = formEl.querySelector('[data-form-actions="true"]');
    if (actionRow) {
        formEl.appendChild(actionRow);
    }
}

export function ordenarEnLinea(form) {
    const formEl = form.querySelector('form');
    if (!formEl) return;
    const actionRow = formEl.querySelector('[data-form-actions="true"]');
    const generalError = formEl.querySelector('[data-monto-general-error="true"]');

    if (generalError) {
        generalError.classList.add('w-100', 'mt-0');
        if (actionRow) {
            formEl.insertBefore(generalError, actionRow);
        }
    }

    if (actionRow) {
        actionRow.classList.remove('mt-0', 'mt-2', 'mt-md-4', 'flex-shrink-0');
        actionRow.classList.add('mt-3', 'justify-content-end', 'w-100');
        const cancelBtn = actionRow.querySelector('#cancelBtn');
        const saveBtn = actionRow.querySelector('button[type="submit"]');
        cancelBtn?.classList.remove('btn-primary');
        cancelBtn?.classList.add('btn-outline-secondary', 'btn-sm');
        saveBtn?.classList.add('btn-sm');
    }
}
