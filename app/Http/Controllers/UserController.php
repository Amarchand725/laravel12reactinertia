<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Repositories\UserRepository;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    protected $repo;
    protected $moduleName;

    public function __construct(UserRepository $repo)
    {
        $this->repo = $repo;
        $this->moduleName = 'users';
    }

    public function index(Request $request){
        $searchable = [
            'name', 'email'
        ];
        $perPage = $request->input('per_page', config('system.default_per_page'));
        
        $search = $request->search;
        
        $models = $this->repo->all(['roles'], $perPage, $search, $searchable);
        $filters = [
            'search' => $search,
            'per_page' => $perPage,
        ];
        return inertia('Users/Index', [
            'moduleName' => $this->moduleName,
            'models' => $models,
            'filters' => $filters
        ]);
    }

    public function create(){
        $roles = Role::pluck('name');
        return inertia('Users/Create', compact('roles'));
    }

    public function store(UserRequest $request){
        $payload = $request->validated();
        $user = $this->repo->create($payload);
        if(!empty($payload['roles'])){
            $user->syncRoles($request->roles);
        }
        return to_route('users.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        $user = $user->load('roles');
        return inertia('Users/Show', compact('user'));
    }

    public function edit(User $user){
        $userRoles = $user->roles()->pluck('name');
        $roles = Role::pluck('name');
        return inertia('Users/Edit', compact('user', 'userRoles', 'roles'));
    }

    public function update(Request $request, User $user){
        $request->validate([
            'name' => 'required',
            'email' => 'required',
        ]);
        
        $user->name = $request->name;
        $user->email = $request->email;
        if($request->password){
            $user->password = Hash::make($request->password);
        }
        $user->save();

        if(!empty($request->roles)){
            $user->syncRoles($request->roles);
        }

        return to_route('users.index');
    }

    public function destroy(User $user){
        $user->delete();
        return to_route('users.index');
    }

    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids'   => ['required', 'array'],
            'ids.*' => ['string'],
        ]);

        $ids = collect($request->ids)
            ->map(fn ($hashid) => User::decodeHashid($hashid))
            ->unique()
            ->values();

        abort_if($ids->isEmpty(), 422, 'Invalid IDs provided.');

        User::whereIn('id', $ids)->delete();

        return back()->with('success', 'Selected users deleted successfully.');
    }
}
