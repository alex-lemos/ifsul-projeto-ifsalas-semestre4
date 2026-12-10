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
        Schema::create('salas', function (Blueprint $table) {
            $table->id();
            $table->string('numero', 50); // equivalente ao VARCHAR(50) NOT NULL
            $table->string('nome', 100)->nullable(); // VARCHAR(100), pode ser nulo
            $table->integer('capacidade')->nullable(); // INT, pode ser nulo
            $table->enum('tipo_sala', ['SALA', 'LAB']); // ENUM
            $table->timestamps(); // created_at e updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('salas');
    }
};
