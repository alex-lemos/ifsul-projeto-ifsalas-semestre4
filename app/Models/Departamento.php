<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Departamento extends Model
{
    use HasFactory;

    /**
     * Nome da tabela (opcional, só se não seguir o plural padrão).
     */
    protected $table = 'departamentos';

    /**
     * Campos que podem ser preenchidos em massa.
     */
    protected $fillable = [
        'nome',
        'email',
        'telefone',
    ];

    /**
     * Mapeamento de relacionamentos
     */
    // Relacionamento departamento(0,n)-(1,n)solicitacao
    public function solicitacoes()
    {
        return $this->belongsToMany(Solicitacao::class, 'solicitacao_departamentos', 'departamento_id', 'solicitacao_id')->withTimestamps();
    }
}
