import { createModuleConfig } from '@/helpers/moduleHelpers';
import { FormField } from '@/modules/types';

// Form fields for create/edit user
const userFormFields: FormField[] = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'password', label: 'Password', type: 'password' },
  { key: 'roles', label: 'Roles', type: 'checkbox', options: [] }, // options passed dynamically
];

// Columns for index table
const userColumns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  {
    key: 'roles',
    label: 'Roles',
    render: (row: { roles?: { id: number; name: string }[] }) => (
      <>
        {row.roles?.map((role) => (
          <span
            key={role.id}
            className="mr-1 bg-green-600 text-white text-xs px-1 rounded"
          >
            {role.name}
          </span>
        ))}
      </>
    ),
  },
  { key: 'created_at', label: 'Created At' },
];

// Export UsersModule
export const UsersModule = createModuleConfig('users', userColumns, userFormFields);
