import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';

/**
 * Hook para detectar cuándo Inertia está realizando una petición o navegación
 * asíncrona (búsquedas, filtros, ordenamiento, cambio de página).
 */
export function useInertiaLoading() {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        const removeStart = router.on('start', () => {
            setIsLoading(true);
        });

        const removeFinish = router.on('finish', () => {
            setIsLoading(false);
        });

        const removeCancel = router.on('cancel', () => {
            setIsLoading(false);
        });

        const removeError = router.on('error', () => {
            setIsLoading(false);
        });

        return () => {
            removeStart();
            removeFinish();
            removeCancel();
            removeError();
        };
    }, []);

    return isLoading;
}
