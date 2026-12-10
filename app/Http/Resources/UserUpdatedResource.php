<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;

class UserUpdatedResource extends UserResource
{
    public function with(Request $request)
    {
        return ["message"=>"Usuário Atualizado!!!"];
    }
}
