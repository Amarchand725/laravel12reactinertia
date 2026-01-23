<?php

namespace App\Models;

use Spatie\Permission\Models\Role as SpatieRole;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Traits\HasHashid;

class Role extends SpatieRole
{
    use SoftDeletes, HasHashid;

    protected $appends = ['hashid'];

    protected $fillable = [
        'name',
        'guard_name',
    ];

    protected $casts = [
        'created_at' => 'datetime:d M Y, H:i',
    ];
}
