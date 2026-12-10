<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SolicitacaoUpdatedResource extends SolicitacaoResource
{
    public function with(Request $request)
    {
        return ["message"=>"Solicitação Atualizada!!!"];
    }
}
