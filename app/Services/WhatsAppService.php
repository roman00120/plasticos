<?php

namespace App\Services;

class WhatsAppService
{
    /**
     * Limpia y valida el número de WhatsApp comercial.
     * Retorna el número limpio con código de país o null si es inválido.
     */
    public static function cleanNumber(?string $phone, string $defaultCountryCode = '52'): ?string
    {
        if (empty($phone)) {
            return null;
        }

        $digits = preg_replace('/[^0-9]/', '', $phone);

        if (empty($digits)) {
            return null;
        }

        // Si son 10 dígitos (número estándar mexicano), anteponer código 52
        if (strlen($digits) === 10) {
            $digits = $defaultCountryCode . $digits;
        }

        if (strlen($digits) < 10 || strlen($digits) > 15) {
            return null;
        }

        return $digits;
    }

    /**
     * Valida si un número telefónico tiene formato correcto para wa.me.
     */
    public static function isValidNumber(?string $phone): bool
    {
        return static::cleanNumber($phone) !== null;
    }

    /**
     * Plantilla 5.1: Consulta desde una tarjeta de producto
     */
    public static function messageForProductCard(string $productName, string $sku): string
    {
        return "Hola, buen día. Me interesa obtener información sobre el siguiente producto:\n\n"
            . "Producto: {$productName}\n"
            . "Código: {$sku}\n\n"
            . "¿Podrían proporcionarme más información?";
    }

    /**
     * Plantilla 5.2: Consulta desde la ficha del producto
     */
    public static function messageForProductDetail(string $productName, string $sku): string
    {
        return "Hola, buen día. Estoy interesado en este producto de Plásticos JalMex:\n\n"
            . "Producto: {$productName}\n"
            . "Código: {$sku}\n\n"
            . "Me gustaría conocer sus características y opciones de cotización.";
    }

    /**
     * Plantilla 5.3: Consulta general
     */
    public static function messageGeneral(): string
    {
        return "Hola, buen día. Me gustaría obtener información sobre los productos y servicios de Plásticos JalMex.\n\n¿Podrían ayudarme?";
    }

    /**
     * Plantilla 5.4: Solicitud de cotización
     */
    public static function messageForQuoteRequest(string $productsDescription): string
    {
        return "Hola, buen día. Me gustaría solicitar información y una cotización sobre los siguientes productos:\n\n"
            . "{$productsDescription}\n\n"
            . "Quedo atento a su respuesta.";
    }

    /**
     * Plantilla Fase 6: Solicitud de cotización múltiple desde el carrito de cotización
     */
    public static function messageForMultiProductQuote(array $items, ?string $customTemplate = null): string
    {
        $lines = [];
        $index = 1;
        $totalPieces = 0;

        foreach ($items as $item) {
            $name = $item['name'] ?? 'Producto';
            $sku = $item['sku'] ?? 'N/A';
            $quantity = max(1, (int) ($item['quantity'] ?? 1));
            $totalPieces += $quantity;

            $lines[] = "{$index}. {$name}\n   SKU: {$sku}\n   Cantidad: {$quantity} piezas";
            $index++;
        }

        $productList = implode("\n\n", $lines);
        $totalProducts = count($items);

        if (!empty($customTemplate) && str_contains($customTemplate, '{PRODUCT_LIST}')) {
            return str_replace(
                ['{PRODUCT_LIST}', '{TOTAL_PRODUCTS}', '{TOTAL_PIECES}'],
                [$productList, (string) $totalProducts, (string) $totalPieces],
                $customTemplate
            );
        }

        return "Hola, equipo de Plásticos JalMex.\n\n"
            . "Me gustaría solicitar una cotización de los siguientes productos:\n\n"
            . "{$productList}\n\n"
            . "Total de productos diferentes: {$totalProducts}\n"
            . "Total de piezas solicitadas: {$totalPieces}\n\n"
            . "Quedo atento a su cotización.\n¡Gracias!";
    }

    /**
     * Genera un enlace directo wa.me válido y codificado para cotización múltiple.
     */
    public static function buildMultiQuoteUrl(?string $phone, array $items, ?string $customTemplate = null, string $defaultCountryCode = '52'): ?string
    {
        if (empty($items)) {
            return null;
        }

        $message = static::messageForMultiProductQuote($items, $customTemplate);

        return static::buildUrl($phone, $message, $defaultCountryCode);
    }

    /**
     * Genera un enlace directo wa.me válido y codificado.
     * Retorna null si el número no es válido.
     */
    public static function buildUrl(?string $phone, string $message, string $defaultCountryCode = '52'): ?string
    {
        $clean = static::cleanNumber($phone, $defaultCountryCode);

        if (!$clean) {
            return null;
        }

        $encoded = rawurlencode($message);

        return "https://wa.me/{$clean}?text={$encoded}";
    }
}
