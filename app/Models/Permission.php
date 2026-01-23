<?php

namespace App\Models;

use Spatie\Permission\Models\Permission as SpatiePermission;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Traits\HasHashid;

class Permission extends SpatiePermission
{
    use SoftDeletes, HasHashid;

    protected $casts = [
        'created_at' => 'datetime:d M Y, H:i',
    ];
}
