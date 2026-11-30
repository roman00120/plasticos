import { useState, useEffect, useCallback } from 'react';
import { QuoteCartItem } from '@/types';

const STORAGE_KEY = 'jalmex_quote_cart_v1';
const CART_UPDATE_EVENT = 'jalmex:cart:updated';

interface CartStorageFormat {
    items: QuoteCartItem[];
}

/**
 * Lee y sanitiza el estado del carrito almacenado en localStorage.
 * Recupera de forma segura ante datos corruptos o versiones previas.
 */
function readStorage(): QuoteCartItem[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return [];
        }

        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.items)) {
            // Estructura corrupta: reset seguro
            return [];
        }

        // Sanitizar cada elemento: id numérico válido y cantidad entera positiva >= 1
        const cleanItems: QuoteCartItem[] = [];
        for (const item of parsed.items) {
            const pId = Number(item.productId);
            const qty = Math.floor(Number(item.quantity));

            if (!Number.isNaN(pId) && pId > 0 && !Number.isNaN(qty) && qty > 0) {
                cleanItems.push({
                    productId: pId,
                    quantity: Math.min(qty, 99999), // Límite razonable
                });
            }
        }

        return cleanItems;
    } catch (e) {
        // En caso de error de parseo JSON, no romper la app
        return [];
    }
}

/**
 * Guarda el estado sanitizado en localStorage y dispara el evento de sincronización.
 */
function writeStorage(items: QuoteCartItem[]): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        const payload: CartStorageFormat = { items };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        window.dispatchEvent(new CustomEvent(CART_UPDATE_EVENT, { detail: { items } }));
    } catch (e) {
        console.error('Error al persistir cotización en localStorage:', e);
    }
}

export function useQuoteCart() {
    const [items, setItems] = useState<QuoteCartItem[]>(() => readStorage());

    // Sincronizar estado cuando cambie en otra pestaña o en otro componente
    useEffect(() => {
        const handleSync = () => {
            setItems(readStorage());
        };

        window.addEventListener(CART_UPDATE_EVENT, handleSync);
        window.addEventListener('storage', handleSync);

        return () => {
            window.removeEventListener(CART_UPDATE_EVENT, handleSync);
            window.removeEventListener('storage', handleSync);
        };
    }, []);

    /**
     * Agrega un producto a la selección.
     * Si ya existe, incrementa la cantidad deseada.
     */
    const addItem = useCallback((productId: number, quantity: number = 1): { success: boolean; isNew: boolean } => {
        const cleanId = Math.floor(Number(productId));
        const cleanQty = Math.max(1, Math.min(Math.floor(Number(quantity) || 1), 99999));

        if (!cleanId || cleanId <= 0) {
            return { success: false, isNew: false };
        }

        const current = readStorage();
        const existingIndex = current.findIndex((item) => item.productId === cleanId);
        let isNew = false;

        if (existingIndex >= 0) {
            current[existingIndex].quantity = Math.min(
                current[existingIndex].quantity + cleanQty,
                99999
            );
        } else {
            current.push({ productId: cleanId, quantity: cleanQty });
            isNew = true;
        }

        writeStorage(current);
        setItems(current);

        return { success: true, isNew };
    }, []);

    /**
     * Actualiza la cantidad exacta de un producto seleccionado.
     */
    const updateQuantity = useCallback((productId: number, quantity: number): void => {
        const cleanId = Math.floor(Number(productId));
        const cleanQty = Math.max(1, Math.min(Math.floor(Number(quantity) || 1), 99999));

        const current = readStorage();
        const index = current.findIndex((item) => item.productId === cleanId);

        if (index >= 0) {
            current[index].quantity = cleanQty;
            writeStorage(current);
            setItems(current);
        }
    }, []);

    /**
     * Incrementa la cantidad de un producto en +1
     */
    const incrementQuantity = useCallback((productId: number): void => {
        const current = readStorage();
        const index = current.findIndex((item) => item.productId === productId);

        if (index >= 0) {
            current[index].quantity = Math.min(current[index].quantity + 1, 99999);
            writeStorage(current);
            setItems(current);
        }
    }, []);

    /**
     * Decrementa la cantidad de un producto en -1 (mínimo 1)
     */
    const decrementQuantity = useCallback((productId: number): void => {
        const current = readStorage();
        const index = current.findIndex((item) => item.productId === productId);

        if (index >= 0 && current[index].quantity > 1) {
            current[index].quantity = current[index].quantity - 1;
            writeStorage(current);
            setItems(current);
        }
    }, []);

    /**
     * Elimina un producto de la selección.
     */
    const removeItem = useCallback((productId: number): void => {
        const cleanId = Math.floor(Number(productId));
        const current = readStorage().filter((item) => item.productId !== cleanId);

        writeStorage(current);
        setItems(current);
    }, []);

    /**
     * Vacía completamente la cotización.
     */
    const clearCart = useCallback((): void => {
        writeStorage([]);
        setItems([]);
    }, []);

    /**
     * Verifica si un producto ya está en la cotización.
     */
    const isInCart = useCallback((productId: number): boolean => {
        return items.some((item) => item.productId === productId);
    }, [items]);

    /**
     * Obtiene la cantidad seleccionada de un producto (0 si no está).
     */
    const getItemQuantity = useCallback((productId: number): number => {
        const found = items.find((item) => item.productId === productId);
        return found ? found.quantity : 0;
    }, [items]);

    // Métricas calculadas
    const totalItems = items.length; // Productos diferentes
    const totalPieces = items.reduce((acc, item) => acc + item.quantity, 0); // Piezas totales solicitadas

    return {
        items,
        addItem,
        updateQuantity,
        incrementQuantity,
        decrementQuantity,
        removeItem,
        clearCart,
        isInCart,
        getItemQuantity,
        totalItems,
        totalPieces,
    };
}
