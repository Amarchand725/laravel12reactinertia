import { createModuleConfig } from '@/helpers/moduleHelpers';
import { FormField } from '@/modules/types';

// Form fields for create/edit role
const roleFormFields: FormField[] = [
  { key: 'name', label: 'Name', type: 'text' },
  {
    key: 'permissions',
    label: 'Permissions',
    type: 'checkbox',
    isPermission: true,
    permissionOptions: {}, // options dynamically filled
  },
];

// Columns for index table
const roleColumns = [
  { key: 'name', label: 'Role' },
  {
    key: 'permissions',
    label: 'Permissions',
    showInIndex: false,
    render: (row: { permissions?: { id: number; name: string }[] }) => (
      <>
        {row.permissions?.map((perm) => (
          <span
            key={perm.id}
            className="mr-1 bg-green-600 text-white text-xs px-1 rounded"
          >
            {perm.name}
          </span>
        ))}
      </>
    ),
  },
  { key: 'created_at', label: 'Created At' },
];

// Export RolesModule
export const RolesModule = createModuleConfig('roles', roleColumns, roleFormFields);