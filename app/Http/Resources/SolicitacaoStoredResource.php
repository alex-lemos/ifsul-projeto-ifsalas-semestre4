<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;


class SolicitacaoStoredResource extends SolicitacaoResource
{
    public function withResponse(Request $request, JsonResponse $response): void
    {
        $response->setStatusCode(201, 'Solicitação Criada!');
    }

    public function with(Request $request): array
    {
        return [
            "message" => 'Solicitação criada com sucesso!!!'
        ];
    }
}
