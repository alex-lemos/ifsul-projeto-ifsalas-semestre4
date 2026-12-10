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
        Schema::create('alteracao_professores', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->string('nome_professor', 100);
            $table->enum('tipo_professor', ['ATUAL', 'NOVO']);

            $table->foreignId('solicitacao_id')
                ->constrained('solicitacoes')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alteracao_professores');
    }
};
