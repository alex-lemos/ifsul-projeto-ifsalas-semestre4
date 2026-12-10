<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SalaUpdatedResource extends SalaResource
{
    public function with(Request $request)
    {
        return ["message"=>"Sala Atualizada!!!"];
    }
}
