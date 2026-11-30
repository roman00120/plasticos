<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $categoryId = $this->route('category')?->id;

        return [
            'name' => ['required', 'string', 'max:120'],
            'slug' => [
                'nullable',
                'string',
                'max:140',
                Rule::unique('categories', 'slug')->ignore($categoryId),
            ],
            'parent_id' => [
                'nullable',
                'exists:categories,id',
                // Evitar que una categoría sea su propio padre
                function ($attribute, $value, $fail) use ($categoryId) {
                    if ($categoryId && (int) $value === (int) $categoryId) {
                        $fail('Una categoría no puede asignarse como su propia subcategoría.');
                    }
                },
            ],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpeg,jpg,png,webp', 'max:3072'],
            'is_active' => ['boolean'],
            'is_featured' => ['boolean'],
            'order' => ['integer', 'min:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'El nombre de la categoría es obligatorio.',
            'slug.unique' => 'Ya existe una categoría con este slug para la URL.',
            'parent_id.exists' => 'La categoría padre seleccionada no existe.',
        ];
    }
}
