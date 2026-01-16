<?php

namespace App\Repositories;

use App\Repositories\Contracts\BaseRepositoryInterface;
use Illuminate\Database\Eloquent\Model;

class BaseRepository implements BaseRepositoryInterface
{
    protected $model;

    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    public function all(array $relations = [], int $perPage = 10, ?string $search = null, array $searchable = [])
    {
        $query = $this->model->with($relations)->latest();

        if ($search && count($searchable)) {
            $query->where(function ($q) use ($search, $searchable) {
                foreach ($searchable as $field) {
                    $q->orWhere($field, 'like', "%{$search}%");
                }
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    public function find(string $uuid)
    {
        return $this->model->where('uuid', $uuid)->firstOrFail();
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function update(string $uuid, array $data)
    {
        $record = $this->find($uuid);
        $record->update($data);
        return $record;
    }

    public function delete(string $uuid)
    {
        $record = $this->find($uuid);
        return $record->delete();
    }
}