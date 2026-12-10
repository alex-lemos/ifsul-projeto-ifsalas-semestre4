<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class SolicitacaoStoreRequest extends FormRequest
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
            'data_solicitacao' => ['required', 'date'],
            'via_solicitacao' => ['required', 'in:WHATSAPP,MEMORANDO,PRESENCIAL,EMAIL,TELEFONE'],
            'solicitante' => ['required', 'string', 'max:100'],
            'motivo' => ['nullable', 'string'],
            'modulo' => ['required', 'in:INTEGRADO,CONCOMITANTE,SUBSEQUENTE,SUPERIOR,EJA'],
            'semestre' => ['required', 'in:1,2,3,4,5,6,7,8,9,10,OP'],
            'turno' => ['required', 'in:M,T,N'],
            'disciplina' => ['required', 'string', 'max:100'],
            'alteracao_time_table' => ['nullable', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'alteracao_suap' => ['nullable', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'alteracao_site' => ['nullable', 'in:PENDENTE,CONCLUIDO,CANCELADO'],
            'status' => ['nullable', 'in:PENDENTE,CONCLUIDO,CANCELADO'],

            // Usar o usuário autenticado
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
