<?php

namespace App\Traits;

use Vinkla\Hashids\Facades\Hashids;

trait HasHashid
{
    /* Encode */
    public function getHashidAttribute(): string
    {
        return Hashids::encode($this->getKey());
    }

    /* Decode */
    public static function decodeHashid(string $hashid): int
    {
        $decoded = Hashids::decode($hashid);

        if (empty($decoded)) {
            abort(404, 'Invalid identifier');
        }

        return $decoded[0];
    }

    /* Route model binding */
    public function resolveRouteBinding($value, $field = null)
    {
        return static::findOrFail(
            static::decodeHashid($value)
        );
    }
}