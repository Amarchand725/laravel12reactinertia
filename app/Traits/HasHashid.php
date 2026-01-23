<?php

namespace App\Traits;

use Vinkla\Hashids\Facades\Hashids;

trait HasHashid
{
    public function getHashidAttribute(): string
    {
        return Hashids::encode($this->getKey());
    }
}