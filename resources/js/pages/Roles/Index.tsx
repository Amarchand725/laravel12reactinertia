import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { can } from '@/lib/can';
import { route } from 'ziggy-js';
import { RolesModule } from '@/modules/modules'; // swap for RolesModule, ProductsModule

export default function Index({ models }) {
  const moduleConfig = RolesModule; // change module here

  return (
    <AppLayout breadcrumbs={[{ title: moduleConfig.title, href: '' }]}>
      <Head title={moduleConfig.title} />

      <div className="p-4">
        {/* Add button */}
        {can(`${moduleConfig.permissionPrefix}-create`) && (
          <Link
            href={route(`${moduleConfig.routePrefix}.create`)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Add {moduleConfig.singular}
          </Link>
        )}

        {/* Table */}
        <table className="min-w-full mt-4 border">
          <thead>
            <tr>
              {moduleConfig.columns.map((col) => (
                <th key={col.key} className="px-4 py-2 border">{col.label}</th>
              ))}
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {models.map((row) => (
              <tr key={row.id}>
                {moduleConfig.columns.map((col) => (
                  <td key={col.key} className="px-4 py-2 border">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}

                <td className="px-4 py-2 border">
                    {can(`${moduleConfig.permissionPrefix}-list`) && (
                    <Link
                      href={route(`${moduleConfig.routePrefix}.show`, row.id)}
                      className="text-green-600 hover:text-green-900"
                    >
                      Show
                    </Link>
                  )}
                  {can(`${moduleConfig.permissionPrefix}-edit`) && (
                    <Link
                      href={route(`${moduleConfig.routePrefix}.edit`, row.id)}
                      className="ml-2 text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </Link>
                  )}
                  {can(`${moduleConfig.permissionPrefix}-delete`) && (
                    <button
                      onClick={() => {
                        if (confirm('Are you sure?')) {
                          router.delete(route(`${moduleConfig.routePrefix}.destroy`, row.id));
                        }
                      }}
                      className="ml-2 text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}