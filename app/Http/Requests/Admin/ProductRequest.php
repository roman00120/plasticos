<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // La autorización se verifica con Policies en el Controlador
    }

    public function rules(): array
    {
        $productId = $this->route('product')?->id;

        return [
            'name' => ['required', 'string', 'max:180'],
            'sku' => [
                'required',
                'string',
                'max:60',
                Rule::unique('products', 'sku')->ignore($productId),
            ],
            'category_id' => ['required', 'exists:categories,id'],
            'subcategory_id' => ['nullable', 'exists:categories,id'],
            'short_description' => ['nullable', 'string', 'max:300'],
            'description' => ['nullable', 'string'],
            'material_type' => ['nullable', 'string', 'max:60'],
            'capacity_volume' => ['nullable', 'string', 'max:60'],
            'neck_finish' => ['nullable', 'string', 'max:60'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
            'order' => ['integer', 'min:0'],
            'attributes' => ['nullable', 'array'],
            'attributes.*.name' => ['required_with:attributes.*.value', 'string', 'max:80'],
            'attributes.*.value' => ['required_with:attributes.*.name', 'string', 'max:255'],
            'images' => ['nullable', 'array'],
            'images.*' => ['file', 'image', 'mimes:jpeg,jpg,png,webp', 'max:4096'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'El nombre del producto es obligatorio.',
            'sku.required' => 'El código único (SKU) es obligatorio.',
            'sku.unique' => 'Ya existe un producto registrado con este código SKU.',
            'category_id.required' => 'Debe seleccionar una categoría principal.',
            'category_id.exists' => 'La categoría seleccionada no existe.',
            'images.*.image' => 'El archivo debe ser una imagen válida (JPG, PNG o WebP).',
            'images.*.max' => 'Cada imagen no debe superar los 4 MB.',
        ];
    }
}
