<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sala extends Model
{
    use HasFactory;

    /**
     * Nome da tabela (opcional, só se não seguir o plural padrão).
     */
    protected $table = 'salas';

    /**
     * Campos que podem ser preenchidos em massa.
     */
    protected $fillable = [
        'numero',
        'nome',
        'capacidade',
        'tipo_sala',
    ];

    /**
     * Casts para conversão automática de tipos.
     */
    protected $casts = [
        'capacidade' => 'integer',
    ];

    /**
     * Mapeamento de relacionamentos
     */
    // Relacionamento sala(0,n)-(1,n)solicitacao
    public function solicitacoes()
    {
        return $this->belongsToMany(Solicitacao::class, 'solicitacao_salas', 'sala_id', 'solicitacao_id')->withPivot('tipo_vinculo')->withTimestamps();
    }
}
