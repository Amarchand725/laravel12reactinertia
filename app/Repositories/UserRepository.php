<?php

namespace App\Repositories;

use App\Models\User;

class UserRepository extends BaseRepository
{
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    // Example of a custom query
    public function activeUsers()
    {
        return $this->model->where('active', 1)->get();
    }
}
