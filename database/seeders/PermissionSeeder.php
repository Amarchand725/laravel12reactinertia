<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Permission;
use App\Models\Role;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'user.list',
            'user.create',
            'user.edit',
            'user.view',
            'user.delete',
            'user.bulk-delete',

            'role.list',
            'role.create',
            'role.edit',
            'role.view',
            'role.delete',
            'role.bulk-delete',
        ];

        foreach($permissions as $permission){
            Permission::firstOrCreate(['name' => $permission]);
        }

        $role = Role::firstOrCreate([
            'name' => 'Admin',
        ]);
        $role->syncPermissions($permissions); //assign permissions

        $admin = User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('admin@123'),
            ]
        );

        $admin->syncRoles(['Admin']);//assign role
    }
}
