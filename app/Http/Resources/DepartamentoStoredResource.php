<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class DepartamentoStoredResource extends DepartamentoResource
{
     public function withResponse(Request $request, JsonResponse $response): void
    {
        $response->setStatusCode(201, 'Departamento Criado!');
    }

    public function with(Request $request): array
    {
        return [
            "message" => 'Departamento criado com sucesso!!!'
        ];
    }
}
