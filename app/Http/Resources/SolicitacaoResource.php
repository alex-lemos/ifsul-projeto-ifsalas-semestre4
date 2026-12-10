<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SolicitacaoResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'data_solicitacao' => $this->data_solicitacao,
            'via_solicitacao' => $this->via_solicitacao,
            'solicitante' => $this->solicitante,
            'motivo' => $this->motivo,
            'modulo' => $this->modulo,
            'semestre' => $this->semestre,
            'turno' => $this->turno,
            'disciplina' => $this->disciplina,
            'alteracao_time_table' => $this->alteracao_time_table,
            'alteracao_suap' => $this->alteracao_suap,
            'alteracao_site' => $this->alteracao_site,
            'status' => $this->status,

            'usuario' => new UserResource($this->whenLoaded('user')),

            'departamentos' => DepartamentoResource::collection(
                $this->whenLoaded('departamentos')
            ),

            'salas' => $this->whenLoaded('salas', function () {
                return $this->salas->map(fn ($sala) => [
                    'id' => $sala->id,
                    'numero' => $sala->numero,
                    'nome' => $sala->nome,
                    'capacidade' => $sala->capacidade,
                    'tipo_sala' => $sala->tipo_sala,
                    'tipo_vinculo' => $sala->pivot->tipo_vinculo,
                ]);
            }),

            'alteracao_professores' => AlteracaoProfessorResource::collection(
                $this->whenLoaded('alteracao_professores')
            ),

            'periodos' => PeriodoResource::collection(
                $this->whenLoaded('periodos')
            ),
        ];
    }
}
