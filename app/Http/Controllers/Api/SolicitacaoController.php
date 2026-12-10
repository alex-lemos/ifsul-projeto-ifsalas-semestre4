<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Controller;
use App\Http\Requests\SolicitacaoStoreRequest;
use App\Http\Requests\SolicitacaoUpdateRequest;
use App\Http\Resources\SolicitacaoResource;
use App\Http\Resources\SolicitacaoResourceCollection;
use App\Http\Resources\SolicitacaoStoredResource;
use App\Http\Resources\SolicitacaoUpdatedResource;
use App\Models\Solicitacao;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SolicitacaoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $solicitacoes = Solicitacao::query()
            ->with([
                'user',
                'departamentos',
                'salas',
                'alteracao_professores',
                'periodos',
            ])
            ->orderByDesc('data_solicitacao')
            ->paginate(perPage: $request->integer('perPage', 10));

        return new SolicitacaoResourceCollection($solicitacoes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(SolicitacaoStoreRequest $request)
    {
        try {
            return DB::transaction(function () use ($request) {
                $dados = $request->validated();
                $dados['usuario_id'] = $request->user()->id;

                $salas = $dados['salas'] ?? [];
                $departamentos = $dados['departamentos'] ?? [];
                $alteracoesProfessores = $dados['alteracao_professores'] ?? [];
                $periodos = $dados['periodos'] ?? [];

                unset(
                    $dados['salas'],
                    $dados['departamentos'],
                    $dados['alteracao_professores'],
                    $dados['periodos']
                );

                $solicitacao = Solicitacao::create($dados);

                $salasParaVincular = [];
                foreach ($salas as $sala) {
                    $salasParaVincular[$sala['sala_id']] = [
                        'tipo_vinculo' => $sala['tipo_vinculo'],
                    ];
                }
                $solicitacao->salas()->sync($salasParaVincular);

                $solicitacao->departamentos()->sync(
                    collect($departamentos)
                        ->pluck('departamento_id')
                        ->all()
                );

                foreach ($alteracoesProfessores as $alteracao) {
                    $solicitacao->alteracao_professores()->create($alteracao);
                }

                foreach ($periodos as $periodo) {
                    $solicitacao->periodos()->create([
                        'dia' => $periodo['dia'],
                        'referencia' => $periodo['referencia'],
                        'periodo' => $periodo['periodo'],
                    ]);
                }

                $solicitacao->load([
                    'user',
                    'departamentos',
                    'salas',
                    'alteracao_professores',
                    'periodos',
                ]);

                return new SolicitacaoStoredResource($solicitacao);
            });
        } catch (\Exception $error) {
            return $this->errorHandler(
                'Não foi possível criar a Solicitação.',
                $error
            );
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Solicitacao $solicitacao)
    {
        $solicitacao->load([
            'user',
            'departamentos',
            'salas',
            'alteracao_professores',
            'periodos',
        ]);

        return new SolicitacaoResource($solicitacao);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(SolicitacaoUpdateRequest $request, Solicitacao $solicitacao)
    {
        try {
            return DB::transaction(function () use ($request, $solicitacao) {
                $dados = $request->validated();

                $salas = $dados['salas'] ?? null;
                $departamentos = $dados['departamentos'] ?? null;
                $alteracoesProfessores = $dados['alteracao_professores'] ?? null;
                $periodos = $dados['periodos'] ?? null;

                unset(
                    $dados['salas'],
                    $dados['departamentos'],
                    $dados['alteracao_professores'],
                    $dados['periodos']
                );

                $solicitacao->update($dados);

                if ($salas !== null) {
                    $salasParaVincular = [];
                    foreach ($salas as $sala) {
                        $salasParaVincular[$sala['sala_id']] = [
                            'tipo_vinculo' => $sala['tipo_vinculo'],
                        ];
                    }
                    $solicitacao->salas()->sync($salasParaVincular);
                }

                if ($departamentos !== null) {
                    $solicitacao->departamentos()->sync(
                        collect($departamentos)
                            ->pluck('departamento_id')
                            ->all()
                    );
                }

                if ($alteracoesProfessores !== null) {
                    $solicitacao->alteracao_professores()->delete();
                    foreach ($alteracoesProfessores as $alteracao) {
                        $solicitacao->alteracao_professores()->create($alteracao);
                    }
                }

                if ($periodos !== null) {
                    $solicitacao->periodos()->delete();
                    foreach ($periodos as $periodo) {
                        $solicitacao->periodos()->create([
                            'dia' => $periodo['dia'],
                            'referencia' => $periodo['referencia'],
                            'periodo' => $periodo['periodo'],
                        ]);
                    }
                }

                $solicitacao->load([
                    'user',
                    'departamentos',
                    'salas',
                    'alteracao_professores',
                    'periodos',
                ]);

                return new SolicitacaoUpdatedResource($solicitacao);
            });
        } catch (\Exception $error) {
            return $this->errorHandler(
                'Não foi possível atualizar a Solicitação.',
                $error
            );
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Solicitacao $solicitacao)
    {
        try {
            $solicitacao->delete();

            return (new SolicitacaoResource($solicitacao))
                ->additional(['message' => 'Solicitação removida.']);
        } catch (\Exception $error) {
            return $this->errorHandler(
                'Não foi possível remover a Solicitação.',
                $error
            );
        }
    }

    public function filter(Request $request)
    {
        $solicitacoes = Solicitacao::query()
            ->with([
                'user',
                'departamentos',
                'salas',
                'alteracao_professores',
                'periodos',
            ]);

        if ($request->filled('status')) {
            $solicitacoes->where('status', $request->string('status')->toString());
        }

        if ($request->filled('solicitante')) {
            $solicitacoes->where(
                'solicitante', 'like', '%' . $request->string('solicitante')->toString() . '%'
            );
        }

        if ($request->filled('departamento')) {
            $solicitacoes->whereHas('departamentos', function ($query) use ($request) {
                $query->where('departamentos.id', $request->integer('departamento')
                );
            });
        }

        if ($request->filled('sala')) {
            $solicitacoes->whereHas('salas', function ($query) use ($request) {
                $query->where('salas.id', $request->integer('sala')
                );
            });
        }

        $resultado = $solicitacoes->paginate(
            perPage: $request->integer('perPage', 10)
        );

        return new SolicitacaoResourceCollection($resultado);
    }

    public function resumo()
    {
        return response()->json([
            'total_solicitacoes' => Solicitacao::count(),
            'total_pendentes' => Solicitacao::where('status', 'PENDENTE')->count(),
        ]);
    }
    }
