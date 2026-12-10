<?php

namespace Database\Factories;

use App\Models\AlteracaoProfessor;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Solicitacao;

/**
 * @extends Factory<AlteracaoProfessor>
 */
class AlteracaoProfessorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nome_professor' => fake()->name(),
            'tipo_professor' => fake()->randomElement(['ATUAL', 'NOVO']),
            'solicitacao_id' => Solicitacao::factory(),
        ];
    }
}
