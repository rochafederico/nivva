// Spec 007, criterio 15: las monedas de una copia de seguridad.
import { cargarMonedas, guardarMonedas } from '../../monedas/monedasRepository.js';

const clave = (nombre) => nombre.toLocaleLowerCase('es');

/** Los códigos de moneda que usan los datos de la copia. */
function monedasUsadas(data) {
    const usadas = new Set();
    JSON.stringify(data, (k, v) => {
        if (k === 'moneda' && typeof v === 'string') usadas.add(v);
        return v;
    });
    return usadas;
}

/** Une las monedas de la copia a las locales: misma id, o una propia con el mismo nombre, se unen; si no, se suman. */
function unir(local, copia) {
    const lista = local.map((m) => ({ ...m }));
    const mapa = {};
    for (const m of copia) {
        const igual = lista.find((l) => l.id === m.id)
            || (m.id.startsWith('propia-') && lista.find((l) => clave(l.nombre) === clave(m.nombre)));
        if (!igual) lista.push({ ...m });
        else {
            mapa[m.id] = igual.id;
            igual.elegida = igual.elegida || m.elegida;
        }
    }
    return { lista, mapa };
}

/**
 * Guarda las monedas de la copia y devuelve los datos con sus monedas ya unidas a las locales.
 * Sobre una app sin configurar, la copia manda. Una copia anterior a esta versión deja Pesos,
 * Dólares y las que usan sus datos, con Pesos como principal.
 */
export async function importarMonedas(data) {
    const local = await cargarMonedas();
    const copia = data.monedas || data.data?.monedas;
    let lista = local.lista;
    let principal = local.guardada ? local.principal : 'ARS';
    let mapa = {};
    if (copia && !local.guardada) ({ lista, principal } = copia);
    else if (copia) ({ lista, mapa } = unir(local.lista, copia.lista));
    const usadas = [...monedasUsadas(data)].map((id) => mapa[id] || id);
    const elegir = new Set([...(copia ? [] : ['ARS', 'USD']), ...usadas]);
    lista = lista.map((m) => (elegir.has(m.id) ? { ...m, elegida: true } : m));
    await guardarMonedas({ lista, principal });
    if (!Object.keys(mapa).length) return data;
    return JSON.parse(JSON.stringify(data), (k, v) => (k === 'moneda' && mapa[v]) || v);
}
