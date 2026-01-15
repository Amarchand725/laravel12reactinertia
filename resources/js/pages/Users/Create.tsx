import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import DynamicForm from '@/components/DynamicForm';
import { UsersModule } from '@/modules/modules';

export default function Create({ roles }) {
  return (
    <AppLayout breadcrumbs={[{ title: `Add ${UsersModule.singular}`, href: '' }]}>
        <Head title={`Add ${UsersModule.singular}`} />
        <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
            <div className="col-sm-2">
                <div className="mb-4">
                    <Link
                    href={route(`${UsersModule.routePrefix}.index`)}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                    Back
                    </Link>
                </div>

                <DynamicForm
                    fields={UsersModule.formFields!.map((f) =>
                    f.key === 'roles' ? { ...f, options: roles } : f
                    )}
                    submitUrl={route(`${UsersModule.routePrefix}.store`)}
                    method="post"
                    submitLabel={`Create ${UsersModule.singular}`}
                />
            </div>
        </div>
    </AppLayout>
  );
}