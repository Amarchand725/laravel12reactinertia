<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use App\Models\Role;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Role::with('permissions')->latest();

        // 🔍 Search (generic)
        if ($search = $request->get('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            });
        }

        $perPage = $request->input('per_page', 10);

        $models = $query
            ->paginate($perPage)
            ->withQueryString(); // 🔑 keep search on pagination 

        $filters = [
            'search' => $request->search,
            'per_page' => $perPage,
        ];
        return inertia('Roles/Index', [
            'models' => $models,
            'filters' => $filters,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // $permissions = Permission::pluck('name');
        $permissions = Permission::all()
        ->groupBy(fn($p) => explode('.', $p->name)[0]); // module-wise
        
        return inertia('Roles/Create', compact('permissions'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'permissions' => 'required'
        ]);

        $role = Role::create(['name' => $request->name]);
        $role->syncPermissions($request->permissions);

        return to_route('roles.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $role = Role::with('permissions')->find($id);
        return inertia('Roles/Show', compact('role'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $role = Role::find($id);
        $rolePermissions = $role->permissions()->pluck('name');
        // $permissions = Permission::pluck('name');
        $permissions = Permission::all()
        ->groupBy(fn($p) => explode('.', $p->name)[0]); // module-wise
        return inertia('Roles/Edit', compact('role', 'rolePermissions', 'permissions'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required',
            'permissions' => 'required'
        ]);

        $role = Role::find($id);
        $role->name = $request->name;
        $role->save();
        
        $role->syncPermissions($request->permissions);

        return to_route('roles.index');
    }

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer', 'exists:roles,id'],
        ]);

        Role::whereIn('id', $request->ids)->delete();

        return back()->with('success', 'Selected roles deleted successfully.');
    }
}
