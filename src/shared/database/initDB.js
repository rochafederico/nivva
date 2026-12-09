// src/database/initDB.js
import { DEUDAS_STORE, MONTOS_STORE, INGRESOS_STORE, GASTOS_STORE, REFINANCIADOS_STORE, REFINANCIACIONES_STORE, AJUSTES_STORE, DB_NAME, VERSION } from './schema.js';
import { FakeIDB } from './localStorageFallback.js';

let db;

export function getDB() {
    return db;
}

export function initDB() {
    return new Promise((resolve) => {
        let request;
        try {
            // indexedDB puede no estar definido (browsers sin soporte) o lanzar
            // SecurityError/NotSupportedError en algunos contextos restringidos.
            request = indexedDB.open(DB_NAME, VERSION);
        } catch {
            db = new FakeIDB();
            resolve(db);
            return;
        }

        request.onupgradeneeded = (event) => {
            db = event.target.result;
            if (!db.objectStoreNames.contains(DEUDAS_STORE)) {
                db.createObjectStore(DEUDAS_STORE, { keyPath: 'id', autoIncrement: true });
            }
            if (!db.objectStoreNames.contains(MONTOS_STORE)) {
                const montosStore = db.createObjectStore(MONTOS_STORE, { keyPath: 'id', autoIncrement: true });
                montosStore.createIndex('by_deudaId', 'deudaId');
                montosStore.createIndex('by_periodo', 'periodo');
            }
            // Crear store para ingresos
            let ingresosStore;
            if (!db.objectStoreNames.contains(INGRESOS_STORE)) {
                ingresosStore = db.createObjectStore(INGRESOS_STORE, { keyPath: 'id', autoIncrement: true });
            } else {
                ingresosStore = request.transaction.objectStore(INGRESOS_STORE);
            }
            if (!ingresosStore.indexNames.contains('by_periodo')) {
                ingresosStore.createIndex('by_periodo', 'periodo');
            }
            if (!ingresosStore.indexNames.contains('by_fecha')) {
                ingresosStore.createIndex('by_fecha', 'fecha');
            }
            if (!db.objectStoreNames.contains(GASTOS_STORE)) {
                const gastosStore = db.createObjectStore(GASTOS_STORE, { keyPath: 'id', autoIncrement: true });
                gastosStore.createIndex('by_periodo', 'periodo');
            }
            if (!db.objectStoreNames.contains(REFINANCIADOS_STORE)) {
                const refinanciados = db.createObjectStore(REFINANCIADOS_STORE, { keyPath: 'id', autoIncrement: true });
                refinanciados.createIndex('by_deudaId', 'deudaId');
            }
            if (!db.objectStoreNames.contains(REFINANCIACIONES_STORE)) {
                db.createObjectStore(REFINANCIACIONES_STORE, { keyPath: 'id', autoIncrement: true }).createIndex('by_deudaId', 'deudaId');
            }
            if (!db.objectStoreNames.contains(AJUSTES_STORE)) {
                db.createObjectStore(AJUSTES_STORE, { keyPath: 'id' });
            }
        };
        request.onsuccess = (event) => {
            db = event.target.result;
            // Otra pestaña con una versión nueva no tiene que quedar trabada por esta.
            db.onversionchange = () => db.close();
            resolve(db);
        };
        request.onerror = () => {
            // IDB bloqueada (ej. Safari en modo privado) — usar fallback localStorage/memoria
            db = new FakeIDB();
            resolve(db);
        };
    });
}
