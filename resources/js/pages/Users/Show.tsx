import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { UsersModule } from '@/modules/modules';
import DynamicShow from '@/components/DynamicShow';
import { can } from '@/lib/can';

export default function Show({ user }) {
  return (
    <AppLayout breadcrumbs={[{ title: `View ${UsersModule.singular}`, href: '' }]}>
      <Head title={`View ${UsersModule.singular}`} />
      <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
        <div className="col-sm-2">
          {can(`${UsersModule.permissionPrefix}.list`) && (
            <Link
              href={route(`${UsersModule.routePrefix}.index`)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block"
            >
              Back
            </Link>
          )}

          <DynamicShow module={UsersModule} record={user} />
        </div>
      </div>
    </AppLayout>
  );
}