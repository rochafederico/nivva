// Campo select de AppForm. Cada opción es un texto o `{ value, label }` (spec 007: la moneda por su nombre).
function opcion(value, texto, selected) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = texto;
    option.selected = selected;
    return option;
}

export function appFormSelect(field, value) {
    const input = document.createElement('select');
    input.className = 'form-select';
    if (field.placeholder) input.appendChild(opcion('', field.placeholder, value === '' || value == null));
    (field.options || []).forEach((opt) => {
        const { value: valor, label } = typeof opt === 'object' ? opt : { value: opt, label: opt };
        input.appendChild(opcion(valor, label, value === valor));
    });
    if (value !== '' && value != null) input.value = value;
    return input;
}
