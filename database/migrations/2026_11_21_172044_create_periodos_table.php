<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('periodos', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->enum('dia', ['SEG', 'TER', 'QUA', 'QUI', 'SEX']);
            $table->enum('referencia', ['ATUAL', 'NOVO']);
            $table->tinyInteger('periodo'); // 1 AND 18

            $table->foreignId('solicitacao_id')
                ->constrained('solicitacoes')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();

            $table->unique(['solicitacao_id', 'referencia', 'dia', 'periodo']);
        });

        DB::statement(
            'ALTER TABLE periodos
            ADD CONSTRAINT chk_periodo
            CHECK (periodo BETWEEN 1 AND 18)'
        );
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('periodos');
    }
};
