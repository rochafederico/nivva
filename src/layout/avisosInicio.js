// Lo que arranca después de dibujar la primera pantalla: avisos de vencimientos y tour (extraído de main.js).
import { TourManager } from '../features/tour/TourManager.js';
import { checkAndNotify } from '../features/notifications/NotificationService.js';
import { listDeudas } from '../features/deudas/deudaRepository.js';

export async function iniciarAvisos() {
    // Verificar y enviar notificaciones de pagos próximos a vencer
    async function runNotificationCheck() {
        try {
            const deudas = await listDeudas();
            await checkAndNotify(deudas);
        } catch (err) {
            console.warn('No se pudo verificar notificaciones:', err);
        }
    }

    await runNotificationCheck();

    // Volver a verificar cada vez que el usuario regresa a la pestaña
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            runNotificationCheck();
        }
    });

    // Iniciar tour guiado en la primera visita (con delay para que el DOM esté listo)
    setTimeout(() => {
        const tour = new TourManager();
        tour.start();
        // Botón "Tour" en el header puede forzar el tour en cualquier momento
        window.addEventListener('tour:start', () => {
            tour._cleanup();
            tour.forceStart();
        });
    }, 500);
}
