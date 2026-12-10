<?php

namespace App\Http\Controllers;

use App\Models\Sala;
use Illuminate\Http\Request;

class SalaController extends Controller
{
    public function index()
    {
        $salas = Sala::all();
        return view('salas.index', compact('salas'));
    }

    public function create()
    {
        return view('salas.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'numero'     => 'required|string|max:50',
            'nome'       => 'nullable|string|max:100',
            'capacidade' => 'nullable|integer',
            'tipo_sala'  => 'required|in:SALA,LAB',
        ]);

        Sala::create($validated);

        return redirect()->route('salas.index');
    }

    public function show(Sala $sala)
    {
        return view('salas.show', compact('sala'));
    }

    public function edit(Sala $sala)
    {
        return view('salas.edit', compact('sala'));
    }

    public function update(Request $request, Sala $sala)
    {
        $validated = $request->validate([
            'numero'     => 'required|string|max:50',
            'nome'       => 'nullable|string|max:100',
            'capacidade' => 'nullable|integer',
            'tipo_sala'  => 'required|in:SALA,LAB',
        ]);

        $sala->update($validated);

        return redirect()->route('salas.index');
    }

    // Página de confirmação antes de excluir
    public function confirmDelete(Sala $sala)
    {
        return view('salas.delete', compact('sala'));
    }

    // Exclusão definitiva
    public function destroy(Sala $sala)
    {
        $sala->delete();
        return redirect()->route('salas.index');
    }
}
