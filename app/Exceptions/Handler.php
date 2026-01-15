<?php

namespace App\Exceptions;

use Throwable;
use Inertia\Inertia;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Spatie\Permission\Exceptions\UnauthorizedException;

class Handler extends ExceptionHandler
{
    // existing properties...

    public function render($request, Throwable $e)
    {
        if ($e instanceof UnauthorizedException) {
            return Inertia::render('Errors/Error403', [
                'status' => 403,
                'permission' => $e->getPermissionNames(),
            ])
            ->toResponse($request)
            ->setStatusCode(403);
        }

        return parent::render($request, $e);
    }
}