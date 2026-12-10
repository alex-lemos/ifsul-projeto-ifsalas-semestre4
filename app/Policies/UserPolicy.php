<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;


class UserPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    // usado no index do UserController
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can view the model.
     */
    // usado no show do UserController
    public function view(User $user, User $model): bool
    {
        return $user->is_admin || $user->id === $model->id;
    }

    /**
     * Determine whether the user can create models.
     */
    // usado no create do UserController
    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can update the model.
     */
    // usado no edit do UserController
    public function update(User $user, User $model): bool
    {
        return $user->is_admin || $user->id === $model->id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    // usado no destroy do UserController
    public function delete(User $user, User $model): bool
    {
        return $user->is_admin || $user->id === $model->id;
    }

    /**
     * Determine whether the user can restore the model.
     */
    // usado no restore do UserController
    public function restore(User $user, User $model): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    // usado no forceDelete do UserController
    public function forceDelete(User $user, User $model): bool
    {
        return false;
    }

    /**
     * Autoriza a atualização do status do usuário (admin).
     */
    public function updateAdminStatus(User $user, User $model): bool
    {
        return $user->is_admin;
    }
}
