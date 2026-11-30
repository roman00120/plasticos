<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageOptimizationService
{
    public static function store(UploadedFile $file, string $folder = 'products'): string
    {
        $hashName = Str::random(24);
        $disk = Storage::disk('public');

        // Si la extensión GD está disponible y la función imagewebp existe, optimizamos a WebP
        if (extension_loaded('gd') && function_exists('imagewebp')) {
            try {
                $imagePath = $file->getRealPath();
                $mime = $file->getMimeType();
                $image = null;

                if ($mime === 'image/jpeg' || $mime === 'image/jpg') {
                    $image = @imagecreatefromjpeg($imagePath);
                } elseif ($mime === 'image/png') {
                    $image = @imagecreatefrompng($imagePath);
                    if ($image) {
                        imagepalettetotruecolor($image);
                        imagealphablending($image, true);
                        imagesavealpha($image, true);
                    }
                } elseif ($mime === 'image/webp') {
                    $image = @imagecreatefromwebp($imagePath);
                }

                if ($image) {
                    $fileName = "{$hashName}.webp";
                    $relativeDestination = "{$folder}/{$fileName}";
                    $tempPath = tempnam(sys_get_temp_dir(), 'webp_');

                    if (imagewebp($image, $tempPath, 82)) {
                        imagedestroy($image);
                        $stream = fopen($tempPath, 'r');
                        $disk->put($relativeDestination, $stream);
                        if (is_resource($stream)) {
                            fclose($stream);
                        }
                        @unlink($tempPath);

                        return $relativeDestination;
                    }

                    imagedestroy($image);
                }
            } catch (\Throwable $e) {
                // Fallback silencioso a almacenamiento nativo si falla el procesamiento gráfico
            }
        }

        // Almacenamiento estándar seguro mediante driver public
        $extension = $file->getClientOriginalExtension() ?: 'jpg';
        $fileName = "{$hashName}.{$extension}";

        return $disk->putFileAs($folder, $file, $fileName);
    }

    public static function delete(?string $path): bool
    {
        if (empty($path)) {
            return false;
        }

        $disk = Storage::disk('public');
        if ($disk->exists($path)) {
            return $disk->delete($path);
        }

        return false;
    }
}
