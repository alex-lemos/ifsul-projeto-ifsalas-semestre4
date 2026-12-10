<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SolicitacaoUpdateRequest extends FormRequest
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
            'data_solicitacao' => ['sometimes', 'date'],
            'via_solicitacao' => ['sometimes', 'in:WHATSAPP,MEMORANDO,PRESENCIAL,EMAIL,TELEFONE'],
            'solicitante' => ['sometimes', 'string', 'max:100'],
            'motivo' => ['sometimes', 'nullable', 'string'],
            'modulo' => ['sometimes', 'in:INTEGRADO,CONCOMITANTE,SUBSEQUENTE,SUPERIOR,EJA'],
            'semestre' => ['sometimes', 'in:1,2,3,4,5,6,7,8,9,10,OP'],
            'turno' => ['sometimes', 'in:M,T,N'],
            'disciplina' => ['sometimes', 'string', 'max:100'],
            'alteracao_time_table' => ['sometimes', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'alteracao_suap' => ['sometimes', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'alteracao_site' => ['sometimes', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'status' => ['sometimes', 'in:PENDENTE,CONCLUIDO,CANCELADO'],

            // 'usuario_id' => ['required', 'exists:users,id'],

            // Salas
            'salas' => ['sometimes', 'array'],
            'salas.*.sala_id' => ['required', 'integer', 'distinct', 'exists:salas,id'],
            'salas.*.tipo_vinculo' => ['required', 'in:ATUAL,NOVA'],

            // Departamentos
            'departamentos' => ['sometimes', 'array'],
            'departamentos.*.departamento_id' => [
                'required', 'integer', 'distinct', 'exists:departamentos,id',
            ],

            // Alteração professor
            'alteracao_professores' => ['sometimes', 'array'],
            'alteracao_professores.*.nome_professor' => ['required', 'string', 'max:100'],
            'alteracao_professores.*.tipo_professor' => ['required', 'in:ATUAL,NOVO'],

            // Alteração períodos
            'periodos' => ['sometimes', 'array'],
            'periodos.*.dia' => ['required', 'in:SEG,TER,QUA,QUI,SEX'],
            'periodos.*.referencia' => ['required', 'in:ATUAL,NOVO'],
            'periodos.*.periodo' => ['required', 'integer', 'between:1,18'],
        ];
    }
}


/*  Exemplo de dados para teste de validação:
    {
        "salas": [
            { "sala_id": 2, "tipo_vinculo": "ATUAL" },
        ],
        "departamentos": [
            { "departamento_id": 1 }
        ],
        "alteracao_professores": [
            { "nome_professor": "Ana Silva", "tipo_professor": "ATUAL" }
        ],
        "periodos": [
            { "dia": "SEG", "referencia": "ATUAL", "periodo": 1 }
        ]
    }
 */
