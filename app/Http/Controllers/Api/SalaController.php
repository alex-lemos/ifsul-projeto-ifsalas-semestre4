<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Controller;

// Requests
use App\Http\Requests\SalaStoreRequest;
use App\Http\Requests\SalaUpdateRequest;

// Resources
use App\Http\Resources\SalaResource;
use App\Http\Resources\SalaResourceCollection;
use App\Http\Resources\SalaStoredResource;
use App\Http\Resources\SalaUpdatedResource;
use Illuminate\Support\Facades\Gate;

// Models
use App\Models\Sala;

use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;


class SalaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // $perPage = 10;
        // if ($request->has('perPage'))
        //     $perPage = $request->perPage;
        // $salas = Sala::paginate(perPage: $perPage, page: $request->page)
        //     ->appends(['perPage' => $request->perPage]);

        $salas = Sala::all();

        return new SalaResourceCollection($salas);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(SalaStoreRequest $request)
    {
        Gate::authorize('create', Sala::class);
        try {
            return new SalaStoredResource(Sala::create($request->validated()));
        } catch (\Exception $error) {
            return $this->errorHandler("Não foi possível criar a Sala!!! Tente mais tarde.", $error);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Sala $sala)
    {
        return new SalaResource($sala);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(SalaUpdateRequest $request, Sala $sala)
    {
        Gate::authorize('update', $sala);
        try {
            $sala->update($request->validated());
            return new SalaUpdatedResource($sala);
        } catch (\Exception $error) {
            return $this->errorHandler("Não foi possível atualizar a Sala!!! Tente mais tarde.", $error);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Sala $sala)
    {
        Gate::authorize('delete', $sala);
        try {
            $sala->delete();
            return new SalaResource($sala)
                    ->additional(['message' => "Sala removida!!!"]);
        } catch (\Exception $error) {
            return $this->errorHandler("Não foi possível remover a Sala!!! Tente mais tarde.", $error);
        }
    }
}
