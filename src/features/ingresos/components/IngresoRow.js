// Fila de un ingreso con su menú ⋮ (spec 006, criterios 15 y 23). Avisa con 'ingreso:edit' e 'ingreso:delete'.
import { createListRow } from '../../../shared/components/ListRow.js';
import '../../../shared/components/MenuButton.js';
import { formatMoneda } from '../../../shared/config/monedas.js';
import { montoHablado } from '../../montos/utils/montoHablado.js';

export function createIngresoRow(ingreso) {
    const titulo = ingreso.descripcion || 'Ingreso';
    const menu = document.createElement('menu-button');
    menu.label = '⋮';
    menu.accessibleName = `Acciones del ingreso ${titulo}, ${montoHablado(ingreso.monto, ingreso.moneda)}`;
    menu.options = [{ value: 'edit', text: 'Editar' }, { value: 'delete', text: 'Eliminar' }];
    menu.render();
    menu.button.style.cssText = 'scroll-margin-block: 5rem;';
    menu.addEventListener('menu:select', (e) => {
        e.stopPropagation();
        menu.dispatchEvent(new CustomEvent(`ingreso:${e.detail.value}`, { detail: { ingreso, boton: menu.button }, bubbles: true }));
    });

    const fila = createListRow({
        avatar: { icon: 'bi-cash-stack', className: 'bg-success-subtle text-success-emphasis' },
        title: titulo,
        date: ingreso.fecha,
        amount: `+ ${formatMoneda(ingreso.monto, ingreso.moneda)}`,
        amountClassName: 'text-success-emphasis',
        controls: [menu],
    });
    fila.dataset.ingresoId = ingreso.id;
    return fila;
}
