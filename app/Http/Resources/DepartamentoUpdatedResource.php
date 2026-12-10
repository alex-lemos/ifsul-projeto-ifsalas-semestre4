<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;

class DepartamentoUpdatedResource extends DepartamentoResource
{
    public function with(Request $request)
    {
        return ["message"=>"Departamento Atualizado!!!"];
    }
}
