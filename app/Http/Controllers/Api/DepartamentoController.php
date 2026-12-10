<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Controller;

// Requests
use App\Http\Requests\DepartamentoStoreRequest;
use App\Http\Requests\DepartamentoUpdateRequest;

// Resources
use App\Http\Resources\DepartamentoResource;
use App\Http\Resources\DepartamentoResourceCollection;
use App\Http\Resources\DepartamentoStoredResource;
use App\Http\Resources\DepartamentoUpdatedResource;
use Illuminate\Support\Facades\Gate;

// Models
use App\Models\Departamento;

use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;


class DepartamentoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // $perPage = 10;
        // if ($request->has('perPage'))
        //     $perPage = $request->perPage;
        // $departamentos = Departamento::paginate(perPage: $perPage, page: $request->page)
        //     ->appends(['perPage' => $request->perPage]);

        $departamentos = Departamento::all();

        return new DepartamentoResourceCollection($departamentos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(DepartamentoStoreRequest $request)
    {
        Gate::authorize('create', Departamento::class);
        try {
            return new DepartamentoStoredResource(Departamento::create($request->validated()));
        } catch (\Exception $error) {
             return $this->errorHandler("Não foi possível criar o Departamento!!! Tente mais tarde.",$error);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Departamento $departamento)
    {
        return new DepartamentoResource($departamento);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(DepartamentoUpdateRequest $request, Departamento $departamento)
    {
        Gate::authorize('update', $departamento);
        try {
            $departamento->update($request->validated());
            return new DepartamentoUpdatedResource($departamento);
        } catch (\Exception $error) {
            return $this->errorHandler("Não foi possível atualizar o Departamento!!! Tente mais tarde.", $error);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Departamento $departamento)
    {
        Gate::authorize('delete', $departamento);
        try{
            $departamento->delete();
            return new DepartamentoResource($departamento)
                    ->additional(['message'=>"Departamento removido!!!"]);
        }catch (\Exception $error) {
            return $this->errorHandler("Não foi possível remover o Departamento!!! Tente mais tarde.",$error);
        }
    }
}
