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
        Schema::create('solicitacao_salas', function (Blueprint $table) {
            $table->timestamps();

            $table->foreignId('solicitacao_id')
                ->constrained('solicitacoes')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();

            $table->foreignId('sala_id')
                ->constrained('salas')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->enum('tipo_vinculo', ['ATUAL', 'NOVA']);

            $table->primary(['solicitacao_id', 'sala_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('solicitacao_salas');
    }
};
