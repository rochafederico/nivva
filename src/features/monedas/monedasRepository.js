// Spec 007: las monedas de la persona, en un registro de `ajustes`, y en memoria para leerlas sin esperar.
import { getDB } from '../../shared/database/initDB.js';
import { AJUSTES_STORE, DEUDAS_STORE, GASTOS_STORE, INGRESOS_STORE, MONTOS_STORE } from '../../shared/database/schema.js';

const CLAVE = 'monedas';

export const SEMILLA = [
    { id: 'ARS', nombre: 'Pesos', signo: '$' },
    { id: 'USD', nombre: 'Dólares', signo: 'US$' },
    { id: 'EUR', nombre: 'Euros', signo: '€' },
    { id: 'BRL', nombre: 'Reales', signo: 'R$' },
];

let actuales = null;

function pedir(store, modo, accion) {
    return new Promise((resolve, reject) => {
        const req = accion(getDB().transaction([store], modo).objectStore(store));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

/**
 * Registro inicial (criterio 3): Pesos; también Dólares si ya usaba Nivva. Pesos es la principal.
 * @param {boolean} yaUsaba Tenía algún egreso o ingreso cargado la primera vez que se abrió esta versión.
 */
export function monedasIniciales(yaUsaba) {
    return {
        id: CLAVE,
        lista: SEMILLA.map((m) => ({ ...m, elegida: m.id === 'ARS' || (yaUsaba && m.id === 'USD') })),
        principal: 'ARS',
        guardada: false,
    };
}

async function yaUsabaNivva() {
    for (const store of [DEUDAS_STORE, GASTOS_STORE, INGRESOS_STORE]) {
        const claves = await pedir(store, 'readonly', (s) => s.getAllKeys());
        if (claves.length) return true;
    }
    return false;
}

/** Lee las monedas; si nunca se guardaron, crea el registro inicial una sola vez. */
export async function cargarMonedas() {
    let registro = await pedir(AJUSTES_STORE, 'readonly', (s) => s.get(CLAVE));
    if (!registro) {
        registro = monedasIniciales(await yaUsabaNivva());
        await pedir(AJUSTES_STORE, 'readwrite', (s) => s.put(registro));
    }
    actuales = registro;
    return registro;
}

/** Las monedas en memoria. Antes de cargar, las de una persona nueva. */
export function monedasActuales() {
    return actuales || monedasIniciales(false);
}

/** Los códigos de moneda que ya usan montos, gastos o ingresos (criterio 6). */
export async function monedasEnUso() {
    const enUso = new Set();
    for (const store of [MONTOS_STORE, GASTOS_STORE, INGRESOS_STORE]) {
        (await pedir(store, 'readonly', (s) => s.getAll())).forEach((r) => r.moneda && enUso.add(r.moneda));
    }
    return enUso;
}

/** Guarda lo que la persona eligió (criterio 11) y avisa a quien muestra cifras. */
export async function guardarMonedas({ lista, principal }) {
    const registro = { id: CLAVE, lista, principal, guardada: true };
    await pedir(AJUSTES_STORE, 'readwrite', (s) => s.put(registro));
    actuales = registro;
    window.dispatchEvent(new CustomEvent('monedas:saved', { detail: {} }));
    return registro;
}

/** Vuelve a empezar, como una persona nueva. */
export async function borrarMonedas() {
    await pedir(AJUSTES_STORE, 'readwrite', (s) => s.delete(CLAVE));
    actuales = null;
}
