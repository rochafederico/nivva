import { monedasActuales } from '../../features/monedas/monedasRepository.js';

export default ['ARS', 'USD'];
/** Spec 007, criterio 16: los indicadores del Inicio usan la moneda principal. */
export const monedaPrincipal = () => monedasActuales().principal;
const getSigno = (moneda) => monedasActuales().lista.find((m) => m.id === moneda)?.signo || '$';
export const formatMoneda = (valor, moneda) => {
    const signo = getSigno(moneda);
    return `${signo} ${Intl.NumberFormat('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor)}`;
};
