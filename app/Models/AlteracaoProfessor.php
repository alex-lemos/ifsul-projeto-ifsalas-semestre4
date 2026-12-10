<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AlteracaoProfessor extends Model
{
    use HasFactory;

    protected $table = 'alteracao_professores';

    protected $fillable = [
        'nome_professor',
        'tipo_professor',
        'solicitacao_id',
    ];

    // Relacionamento alteracao_professor(0,n)-(1,1)solicitacao
    public function solicitacao()
    {
        return $this->belongsTo(Solicitacao::class, 'solicitacao_id');
    }
}
