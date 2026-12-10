<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SalaUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'numero' => ['sometimes', 'string', 'max:50'],
            'nome' => ['sometimes', 'nullable', 'string', 'max:100'],
            'capacidade' => ['sometimes', 'nullable', 'integer', 'min:1'],
            'tipo_sala' => ['sometimes', 'in:SALA,LAB'],
        ];
    }
}
