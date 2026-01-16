<?php

namespace App\Repositories\Contracts;

interface BaseRepositoryInterface
{
    public function all(array $relations = [], int $perPage = 10, ?string $search = null, array $searchable = []);
    public function find(string $uuid);
    public function create(array $data);
    public function update(string $uuid, array $data);
    public function delete(string $uuid);
}