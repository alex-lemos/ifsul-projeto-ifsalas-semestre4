<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Controller;
use Cloudinary\Cloudinary;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Gate;
use Illuminate\Http\Request;

// Requests
use App\Http\Requests\UserStoreRequest;
use App\Http\Requests\UserUpdateRequest;

// Resources
use App\Http\Resources\UserResource;
use App\Http\Resources\UserResourceCollection;
use App\Http\Resources\UserStoredResource;
use App\Http\Resources\UserUpdatedResource;

// Models
use App\Models\User;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        Gate::authorize('viewAny', User::class);

        // $perPage = 5;
        // if ($request->has('perPage'))
        //     $perPage = $request->perPage;
        // $users = User::paginate(perPage: $perPage, page: $request->page)
        //     ->appends(['perPage' => $request->perPage]);

        $users = User::all();

        return new UserResourceCollection($users);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(UserStoreRequest $request)
    {
        Gate::authorize('create', User::class);
        
        $cloudinary = null;
        $fotoPublicId = null;

        try {
            $dados = $request->validated();

            if ($request->hasFile('foto')) {
                $cloudinary = new Cloudinary();

                $upload = $cloudinary->uploadApi()->upload(
                    $request->file('foto')->getRealPath(),
                    ['folder' => 'users']
                );

                $fotoPublicId = $upload['public_id'];
                $dados['foto'] = $upload['secure_url'];
                $dados['foto_public_id'] = $fotoPublicId;
            }

            return new UserStoredResource(User::create($dados));
        } catch (\Exception $error) {
            if ($cloudinary !== null && $fotoPublicId !== null) {
                try {
                    $cloudinary->uploadApi()->destroy($fotoPublicId);
                } catch (\Throwable $cleanupError) {
                    Log::warning(
                        'Não foi possível limpar a foto após falha ao criar o usuário.',
                        [
                            'public_id' => $fotoPublicId,
                            'exception' => $cleanupError,
                        ]
                    );
                }
            }

            return $this->errorHandler('Erro ao criar o Usuário!!!', $error);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        Gate::authorize('view', $user);
        return new UserResource($user);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UserUpdateRequest $request, User $user)
    {
        Gate::authorize('update', $user);

        $fotoPublicIdAntiga = $user->foto_public_id;
        $cloudinary = null;
        $fotoNovaPublicId = null;

        try {
            $validated = $request->validated();

            if (blank($validated['password'] ?? null)) {
                unset($validated['password']);
            }

            if ($request->hasFile('foto')) {
                $cloudinary = new Cloudinary();

                $upload = $cloudinary->uploadApi()->upload(
                    $request->file('foto')->getRealPath(),
                    ['folder' => 'users']
                );

                $validated['foto'] = $upload['secure_url'];
                $validated['foto_public_id'] = $upload['public_id'];
                $fotoNovaPublicId = $upload['public_id'];
            } else {
                unset($validated['foto']);
            }

            if (!$user->update($validated)) {
                throw new \RuntimeException('Não foi possível atualizar o usuário.');
            }
        } catch (\Exception $error) {
            if ($cloudinary !== null && $fotoNovaPublicId !== null) {
                try {
                    $cloudinary->uploadApi()->destroy($fotoNovaPublicId);
                } catch (\Throwable $cleanupError) {
                    Log::warning('Não foi possível remover a nova foto do Cloudinary após falha na atualização.', [
                        'public_id' => $fotoNovaPublicId,
                        'exception' => $cleanupError,
                    ]);
                }
            }

            return $this->errorHandler(
                'Não foi possível atualizar o Usuário!!!',
                $error
            );
        }

        if ($cloudinary !== null && $fotoPublicIdAntiga) {
            try {
                $cloudinary->uploadApi()->destroy($fotoPublicIdAntiga);
            } catch (\Throwable $cleanupError) {
                Log::warning('Não foi possível remover a foto antiga do Cloudinary.', [
                    'public_id' => $fotoPublicIdAntiga,
                    'exception' => $cleanupError,
                ]);
            }
        }

        return new UserUpdatedResource($user);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        Gate::authorize('delete', $user);

        $fotoPublicId = $user->foto_public_id;

        try {
            $user->delete();
        } catch (\Exception $error) {
            return $this->errorHandler(
                'Não foi possível remover o Usuário!!!',
                $error
            );
        }

        if ($fotoPublicId) {
            try {
                $cloudinary = new Cloudinary();
                $cloudinary->uploadApi()->destroy($fotoPublicId);
            } catch (\Throwable $cleanupError) {
                Log::warning('Não foi possível remover a foto do usuário do Cloudinary.', [
                    'public_id' => $fotoPublicId,
                    'exception' => $cleanupError,
                ]);
            }
        }

        return new UserResource($user)
            ->additional(['message' => 'Usuário removido!!!']);
    }

    /**
     * Atualiza o status do usuário (admin/normal).
     */
    public function updateAdminStatus(Request $request, User $user)
    {
        Gate::authorize('updateAdminStatus', $user);

        $validated = $request->validate([
            'is_admin' => ['required', 'boolean'],
        ]);

        try {
            $user->is_admin = $validated['is_admin'];
            $user->save();

            return new UserResource($user)
                ->additional(['message' => 'Status do usuário atualizado com sucesso!']);
        } catch (\Exception $error) {
            return $this->errorHandler(
                'Não foi possível atualizar o status do usuário!',
                $error
            );
        }
    }
}
