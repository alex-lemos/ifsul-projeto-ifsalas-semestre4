<?php

namespace Database\Factories;

use App\Models\Solicitacao;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

/**
 * @extends Factory<Solicitacao>
 */
class SolicitacaoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'data_solicitacao' => fake()->date(),
            'via_solicitacao' => fake()->randomElement([
                'WHATSAPP',
                'MEMORANDO',
                'PRESENCIAL',
                'EMAIL',
                'TELEFONE',
            ]),
            'solicitante' => fake()->name(),
            'motivo' => fake()->paragraph(),
            'modulo' => fake()->randomElement([
                'INTEGRADO',
                'CONCOMITANTE',
                'SUBSEQUENTE',
                'SUPERIOR',
                'EJA',
            ]),
            'semestre' => fake()->randomElement([
                '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'OP',
            ]),
            'turno' => fake()->randomElement(['M', 'T', 'N']),
            'disciplina' => fake()->words(2, true),
            'alteracao_time_table' => 'PENDENTE',
            'alteracao_suap' => 'PENDENTE',
            'alteracao_site' => 'PENDENTE',
            'status' => 'PENDENTE',
            'usuario_id' => User::query()
                ->inRandomOrder()
                ->firstOrFail()
                ->getKey(),
        ];
    }
}
