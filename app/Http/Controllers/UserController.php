<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Repositories\UserRepository;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Hashids;

class UserController extends Controller
{
    protected $repo;

    public function __construct(UserRepository $repo)
    {
        $this->repo = $repo;
    }

    public function index(Request $request){
        $searchable = [
            'name'
        ];
        $perPage = $request->input('per_page', 10);
        
        $search = $request->search;
        
        $users = $this->repo->all(['roles'], $perPage, $search, $searchable);
        $filters = [
            'search' => $search,
            'per_page' => $perPage,
        ];
        return inertia('Users/Index', [
            'models' => $users,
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
    public function show(string $hashId)
    {
        $decoded = Hashids::decode($hashId);
        $id = $decoded[0];
        $user = User::with('roles')->findOrFail($id);
        return inertia('Users/Show', compact('user'));
    }

    public function edit($hashId){
        $decoded = Hashids::decode($hashId);
        $id = $decoded[0];
        $user = User::find($id);
        $userRoles = $user->roles()->pluck('name');
        $roles = Role::pluck('name');
        return inertia('Users/Edit', compact('user', 'userRoles', 'roles'));
    }

    public function update(Request $request, $hashId){
        $request->validate([
            'name' => 'required',
            'email' => 'required',
        ]);
        
        $decoded = Hashids::decode($hashId);
        $id = $decoded[0];
        $user = User::find($id);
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

    public function destroy($hashId){
        $decoded = Hashids::decode($hashId);
        $id = $decoded[0];
        User::where('id', $id)->delete();
        return to_route('users.index');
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

        User::whereIn('id', $decodedIds)->delete();

        return back()->with('success', 'Selected users deleted successfully.');
    }
}
