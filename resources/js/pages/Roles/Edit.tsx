import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import DynamicForm from '@/components/DynamicForm';
import { RolesModule } from '@/modules/modules';

export default function Edit({ role, rolePermissions, permissions }) {
  return (
    <AppLayout breadcrumbs={[{ title: `Edit ${RolesModule.singular}`, href: '' }]}>
        <Head title={`Edit ${RolesModule.singular}`} />
        <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
            <div className="col-sm-2">
                <div className="mb-4">
                    <Link
                    href={route(`${RolesModule.routePrefix}.index`)}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                    Back
                    </Link>
                </div>

                <DynamicForm
                    fields={RolesModule.formFields!.map((f) =>
                    f.key === 'permissions' ? { ...f, options: permissions } : f
                    )}
                    initialData={{
                    name: role.name,
                    email: role.email,
                    password: '',
                    permissions: rolePermissions || [],
                    }}
                    submitUrl={route(`${RolesModule.routePrefix}.update`, role.id)}
                    method="put"
                    submitLabel={`Update ${RolesModule.singular}`}
                />
            </div>
        </div>
    </AppLayout>
  );
}