<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('solicitacoes', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->date('data_solicitacao')->useCurrent();
            $table->enum('via_solicitacao', ['WHATSAPP', 'MEMORANDO', 'PRESENCIAL', 'EMAIL', 'TELEFONE']);
            $table->string('solicitante', 100);
            $table->text('motivo')->nullable();
            $table->enum('modulo', ['INTEGRADO', 'CONCOMITANTE', 'SUBSEQUENTE', 'SUPERIOR', 'EJA']);
            $table->enum('semestre', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'OP']);
            $table->enum('turno', ['M', 'T', 'N']);
            $table->string('disciplina', 100);
            $table->enum('alteracao_time_table', ['PENDENTE', 'CONCLUIDO', 'CANCELADO'])->default('PENDENTE');
            $table->enum('alteracao_suap', ['PENDENTE', 'CONCLUIDO', 'CANCELADO'])->default('PENDENTE');
            $table->enum('alteracao_site', ['PENDENTE', 'CONCLUIDO', 'CANCELADO'])->default('PENDENTE');
            $table->enum('status', ['PENDENTE', 'CONCLUIDO', 'CANCELADO'])->default('PENDENTE');

            $table->foreignId('usuario_id')
                ->constrained('users')
                ->cascadeOnUpdate()
                ->restrictOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('solicitacoes');
    }
};
