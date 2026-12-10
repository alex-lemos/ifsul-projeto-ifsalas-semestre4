<?php

namespace Database\Factories;

use App\Models\Periodo;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Solicitacao;

/**
 * @extends Factory<Periodo>
 */
class PeriodoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'referencia' => fake()->randomElement(['ATUAL', 'NOVO']),
            'dia' => fake()->randomElement([
                'SEG', 'TER', 'QUA', 'QUI', 'SEX',
            ]),
            'periodo' => fake()->numberBetween(1, 18),
            'solicitacao_id' => Solicitacao::factory(),
        ];
    }
}
