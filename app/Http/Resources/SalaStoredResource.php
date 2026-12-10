<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SalaStoredResource extends SalaResource
{
     public function withResponse(Request $request, JsonResponse $response): void
    {
        $response->setStatusCode(201, 'Sala Criada!');
    }

    public function with(Request $request): array
    {
        return [
            "message" => 'Sala criada com sucesso!!!'
        ];
    }
}
