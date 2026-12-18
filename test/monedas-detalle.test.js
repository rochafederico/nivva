// Spec 007, T07: el detalle de un egreso nombra la moneda.
import { assert } from './setup.js';
import '../src/features/deudas/components/DebtDetailModal.js';
import { borrarMonedas, cargarMonedas } from '../src/features/monedas/monedasRepository.js';

async function detalle() {
    console.log('  Detalle de un egreso: la moneda por su nombre');
    await borrarMonedas();
    await cargarMonedas();
    const modal = document.body.appendChild(document.createElement('debt-detail-modal'));
    await modal.openDetail({ id: 1, acreedor: 'Banco', tipoDeuda: 'Préstamo', montos: [
        { monto: 10, moneda: 'USD', vencimiento: '2099-01-01', pagado: false },
        { monto: 20, moneda: 'ARS', vencimiento: '2099-02-01', pagado: false },
    ] });
    const fila = [...modal.ui._modalEl.querySelectorAll('.border-bottom')].find((f) => f.firstChild.textContent === 'Moneda');
    assert(fila?.lastChild.textContent === 'Dólares, Pesos', 'Moneda dice Dólares, Pesos');
    modal.close();
    modal.remove();
}

export const tests = [detalle];
