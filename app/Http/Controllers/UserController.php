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

    public function __construct(UserRepository $repo)
    {
        $this->repo = $repo;
    }

    public function index(Request $request){
        $users = $this->repo->all(['roles'], 10, $request->search);
        return inertia('Users/Index', [
            'models' => $users,
            'filters' => $request->only('search'),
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
    public function show(string $id)
    {
        $user = User::with('roles')->find($id);
        return inertia('Users/Show', compact('user'));
    }

    public function edit($id){
        $user = User::find($id);
        $userRoles = $user->roles()->pluck('name');
        $roles = Role::pluck('name');
        return inertia('Users/Edit', compact('user', 'userRoles', 'roles'));
    }

    public function update(Request $request, $id){
        $request->validate([
            'name' => 'required',
            'email' => 'required',
        ]);
        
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

    public function destroy($id){
        User::where('id', $id)->delete();
        return to_route('users.index');
    }
}
