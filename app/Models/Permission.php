<?php

namespace App\Models;

use Spatie\Permission\Models\Permission as SpatiePermission;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\SoftDeletes;

class Permission extends SpatiePermission
{
    use HasUuid, SoftDeletes;

    protected $casts = [
        'created_at' => 'datetime:d M Y, H:i',
    ];
}
