// DebtRowItem: badge solo cuando aporta información (vencido); pagado lo indica el switch
import { assert } from './setup.js';
import { DebtRowItem } from '../src/features/deudas/components/DebtRowItem.js';

export async function testDebtRowItemBadgeSoloVencido() {
    console.log('  DebtRowItem: sin badge Pagado/Pendiente; solo Vencido');
    const base = { id: 9001, acreedor: 'Badge Test', monto: 10, moneda: 'ARS', _onRowClick: () => {} };
    const pagado = new DebtRowItem({ ...base, vencimiento: '2000-01-01', pagado: true }, { showDetailAction: true }).element;
    assert(pagado.querySelector('.badge') === null, 'Un monto pagado no muestra badge (lo indica el switch)');
    const vencido = new DebtRowItem({ ...base, vencimiento: '2000-01-01', pagado: false }, { showDetailAction: true }).element;
    assert(vencido.querySelector('.badge')?.textContent === 'Vencido', 'Un monto impago vencido muestra "Vencido"');
}
