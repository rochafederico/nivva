import { monedasActuales } from '../../features/monedas/monedasRepository.js';

export default ['ARS', 'USD'];
/** Spec 007, criterio 16: los indicadores del Inicio usan la moneda principal. */
/** Spec 007, criterio 12: las elegidas, por su nombre y en el orden de la lista; `actual` va aunque ya no esté elegida. */
export const opcionesMoneda = (actual) => monedasActuales().lista
    .filter((m) => m.elegida || m.id === actual)
    .map((m) => ({ value: m.id, label: m.nombre }));
/** Todas las monedas de la lista, elegidas o no, en su orden. */
export const todasLasMonedas = () => monedasActuales().lista;
export const monedaPrincipal = () => monedasActuales().principal;
const getSigno = (moneda) => monedasActuales().lista.find((m) => m.id === moneda)?.signo || '$';
export const formatMoneda = (valor, moneda) => {
    const signo = getSigno(moneda);
    return `${signo} ${Intl.NumberFormat('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor)}`;
};
