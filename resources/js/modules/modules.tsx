import { createModuleConfig } from '@/helpers/moduleHelpers';
import { FormField } from '@/modules/types';

// Define form fields (for create/edit)
const userFormFields: FormField[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'password', label: 'Password', type: 'password' },
  { key: 'roles', label: 'Roles', type: 'checkbox', options: [] }, // options passed dynamically
];

// export const UsersModule = createModuleConfig('users');
// UsersModule.columns = [
//   { key: 'id', label: 'ID' },
//   { key: 'name', label: 'Name' },
//   { key: 'email', label: 'Email' },
//   {
//     key: 'roles',
//     label: 'Roles',
//     render: (row: { roles?: { id: number; name: string }[] }) => (
//       <>
//         {row.roles?.map((role) => (
//           <span key={role.id} className="mr-1 bg-green-600 text-white text-xs px-1">
//             {role.name}
//           </span>
//         ))}
//       </>
//     ),
//   },
//   { key: 'created_at', label: 'Created At' },
// ];

// Users module
export const UsersModule = createModuleConfig('users', [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  {
    key: 'roles',
    label: 'Roles',
    render: (row: { roles?: { id: number; name: string }[] }) => (
      <>
        {row.roles?.map((role) => (
          <span key={role.id} className="mr-1 bg-green-600 text-white text-xs px-1">
            {role.name}
          </span>
        ))}
      </>
    ),
  },
  { key: 'created_at', label: 'Created At' },
], userFormFields);

// Roles module
const roleFormFields: FormField[] = [
  { key: 'name', label: 'Name' },
  { key: 'permissions', label: 'Permissions', type: 'checkbox', options: [] },
];

export const RolesModule = createModuleConfig('roles', [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  {
    key: 'permissions',
    label: 'Permissions',
    render: (row: { permissions?: { id: number; name: string }[] }) => (
      <>
        {row.permissions?.map((permission) => (
          <span key={permission.id} className="mr-1 bg-green-600 text-white text-xs px-1">
            {permission.name}
          </span>
        ))}
      </>
    ),
  },
  { key: 'created_at', label: 'Created At' },
], roleFormFields);

// export const RolesModule = createModuleConfig('roles');
// RolesModule.columns = [
//   { key: 'id', label: 'ID' },
//   { key: 'name', label: 'Name' },
//   {
//     key: 'permissions',
//     label: 'Permissions',
//     render: (row: { permissions?: { id: number; name: string }[] }) => (
//       <>
//         {row.permissions?.map((permission) => (
//           <span key={permission.id} className="mr-1 bg-green-600 text-white text-xs px-1">
//             {permission.name}
//           </span>
//         ))}
//       </>
//     ),
//   },
//   { key: 'created_at', label: 'Created At' },
// ];