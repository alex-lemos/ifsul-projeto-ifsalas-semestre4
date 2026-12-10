<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Solicitacao extends Model
{
    use HasFactory;

    /**
     * Nome da tabela (opcional, só se não seguir o plural padrão).
     */
    protected $table = 'solicitacoes';

    /**
     * Campos que podem ser preenchidos em massa.
     */
    protected $fillable = [
        'data_solicitacao',
        'via_solicitacao',
        'solicitante',
        'motivo',
        'modulo',
        'semestre',
        'turno',
        'disciplina',
        'alteracao_time_table',
        'alteracao_suap',
        'alteracao_site',
        'status',
        'usuario_id',
    ];

    /**
     * Mapeamento de relacionamentos
     */
    // Relacionamento solicitacao(0,n)-(1,1)user
    public function user()
    {
        return $this->belongsTo(User::class, 'usuario_id');
    }

    // Relacionamento solicitacao(0,n)-(1,n)sala
    public function salas()
    {
        return $this->belongsToMany(Sala::class, 'solicitacao_salas', 'solicitacao_id', 'sala_id')->withPivot('tipo_vinculo')->withTimestamps();
    }

    // Relacionamento solicitacao(0,n)-(1,n)departamento
    public function departamentos()
    {
        return $this->belongsToMany(Departamento::class, 'solicitacao_departamentos', 'solicitacao_id', 'departamento_id')->withTimestamps();
    }

    // Relacionamento solicitacao(1,1)-(0,n)alteracao_professor
    public function alteracao_professores()
    {
        return $this->hasMany(AlteracaoProfessor::class, 'solicitacao_id');
    }

    // Relacionamento solicitacao(1,1)-(0,n)periodo
    public function periodos()
    {
        return $this->hasMany(Periodo::class, 'solicitacao_id');
    }
}
