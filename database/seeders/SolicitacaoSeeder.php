<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Sala;
use App\Models\Departamento;
use App\Models\Solicitacao;
use App\Models\AlteracaoProfessor;
use App\Models\Periodo;
use RuntimeException;

class SolicitacaoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $salas = Sala::all();
        $departamentos = Departamento::all();

        if ($salas->count() < 2 || $departamentos->count() < 2) {
            throw new \RuntimeException(
                'Cadastre pelo menos duas salas e dois departamentos antes de executar este seeder.'
            );
        }

        // A factory seleciona um usuário já cadastrado.
        for ($i = 0; $i < 25; $i++) {
            $status = ['PENDENTE', 'CONCLUIDO', 'CANCELADO'][$i % 3];

            $solicitacao = Solicitacao::factory()->create([
                'status' => $status,
            ]);

            AlteracaoProfessor::factory()
                ->for($solicitacao, 'solicitacao')
                ->create();

            foreach (['ATUAL', 'NOVO'] as $referencia) {
                $horarios = collect(['SEG', 'TER', 'QUA', 'QUI', 'SEX'])
                    ->crossJoin(range(1, 18))
                    ->shuffle()
                    ->take(fake()->numberBetween(1, 3));

                foreach ($horarios as [$dia, $numeroPeriodo]) {
                    Periodo::factory()
                        ->for($solicitacao, 'solicitacao')
                        ->create([
                            'referencia' => $referencia,
                            'dia' => $dia,
                            'periodo' => $numeroPeriodo,
                        ]);
                }
            }

            $salasSelecionadas = $salas
                ->random(fake()->numberBetween(1, 2))
                ->values();

            $salasParaAnexar = [];

            foreach ($salasSelecionadas as $indice => $sala) {
                $salasParaAnexar[$sala->getKey()] = [
                    'tipo_vinculo' => $indice === 0 ? 'ATUAL' : 'NOVA',
                ];
            }

            $solicitacao->salas()->attach($salasParaAnexar);

            $departamentosSelecionados = $departamentos
                ->random(fake()->numberBetween(1, 2));

            $solicitacao->departamentos()->attach(
                $departamentosSelecionados->modelKeys()
            );
        }

    }
}
