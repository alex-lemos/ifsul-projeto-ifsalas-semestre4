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
        Schema::create('solicitacao_departamentos', function (Blueprint $table) {
            $table->timestamps();

            $table->foreignId('solicitacao_id')
                ->constrained('solicitacoes')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();

            $table->foreignId('departamento_id')
                ->constrained('departamentos')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->primary(['solicitacao_id', 'departamento_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('solicitacao_departamentos');
    }
};
