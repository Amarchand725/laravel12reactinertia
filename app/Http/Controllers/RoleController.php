<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use App\Models\Role;
use Hashids;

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
    // public function show(string $hashId)
    // {
    //     $decoded = Hashids::decode($hashId);
    //     abort_if(empty($decoded), 404);
    //     $role = Role::with('permissions')->find($decoded[0]);
        
    //     $permissionOptions = [];
    //     foreach ($role->permissions as $perm) {
    //         $moduleName = $perm->module; // e.g., "Users"

    //         if (!isset($permissionOptions[$moduleName])) {
    //             $permissionOptions[$moduleName] = [];
    //         }

    //         $permissionOptions[$moduleName][] = [
    //             'id' => $perm->id,
    //             'name' => $perm->name,
    //         ];
    //     }
    //     // dd($role);
    //     return inertia('Roles/Show', compact('role'));
    // }
    public function show(string $hashId)
    {
        $decoded = Hashids::decode($hashId);
        abort_if(empty($decoded), 404);

        $role = Role::with('permissions')->find($decoded[0]);

        // Module-wise assigned permissions
        $permissionOptions = [];
        foreach ($role->permissions as $perm) {
            [$module, $action] = explode('.', $perm->name);

            // Capitalize module name
            $moduleName = ucfirst($module);
            
            if (!isset($permissionOptions[$moduleName])) {
                $permissionOptions[$moduleName] = [];
            }
            $permissionOptions[$moduleName][] = [
                'id' => $perm->id,
                'name' => $perm->name,
            ];
        }

        // Flat array for easy checking in frontend
        $role->permission_options = $permissionOptions;
        
        return inertia('Roles/Show', compact('role'));
    }



    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $hashId)
    {
        $decoded = Hashids::decode($hashId);
        abort_if(empty($decoded), 404);
        $role = Role::find($decoded[0]);
        $rolePermissions = $role->permissions()->pluck('name');
        $permissions = Permission::all()
        ->groupBy(fn($p) => explode('.', $p->name)[0]); // module-wise
        return inertia('Roles/Edit', compact('role', 'rolePermissions', 'permissions'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $hashId)
    {
        $request->validate([
            'name' => 'required',
            'permissions' => 'required'
        ]);

        $decoded = Hashids::decode($hashId);
        abort_if(empty($decoded), 404);
        $id = $decoded[0];
        $role = Role::find($id);
        $role->name = $request->name;
        $role->save();
        
        $role->syncPermissions($request->permissions);

        return to_route('roles.index');
    }

    public function destroy($hashId){
        $decoded = Hashids::decode($hashId);
        $id = $decoded[0];
        Role::where('id', $id)->delete();
        return to_route('roles.index');
    }

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids'   => ['required', 'array'],
            'ids.*' => ['string'],
        ]);
        
        $decodedIds = collect($request->ids)
            ->map(fn ($hashid) => Hashids::decode($hashid))
            ->filter()               // remove invalid
            ->map(fn ($arr) => $arr[0] ?? null)
            ->filter()
            ->unique()
            ->values();
        
        abort_if($decodedIds->isEmpty(), 422, 'Invalid IDs provided.');

        Role::whereIn('id', $decodedIds)->delete();

        return back()->with('success', 'Selected roles deleted successfully.');
    }
}
