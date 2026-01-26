import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { can } from '@/lib/can';
import { route } from 'ziggy-js';
import Pagination from '@/components/Pagination';
import ListFilters from '@/components/ListFilters';
import { useBulkActions } from '@/hooks/useBulkActions';
import { RolesModule } from '@/modules/modules';

export default function Index({ models, filters }) {
  const module = RolesModule;

  const {
    selected,
    allSelected,
    toggleAll,
    toggleOne,
    bulkDelete,
  } = useBulkActions(
    models.data,
    `${module.routePrefix}.bulk-delete`
  );

  return (
    <AppLayout breadcrumbs={[{ title: module.title, href: '' }]}>
      <Head title={module.title} />

      <div className="p-4">
        {/* Create */}
        {can(`${module.permissionPrefix}.create`) && (
          <Link
            href={route(`${module.routePrefix}.create`)}
            className="bg-blue-600 text-white px-4 py-2 rounded mb-4 inline-block"
          >
            Add {module.singular}
          </Link>
        )}

        {/* Bulk delete */}
        {selected.length > 0 &&
          can(`${module.permissionPrefix}.bulk-delete`) && (
            <button
              onClick={bulkDelete}
              className="bg-red-600 text-white px-4 py-2 rounded mb-4 ml-2"
            >
              Delete Selected ({selected.length})
            </button>
          )}

        {/* Filters */}
        <ListFilters
          routeName={`${module.routePrefix}.index`}
          search={filters.search || ''}
          perPage={filters.per_page || 10}
          title={module.title}
        />

        {/* Table */}
        <table className="min-w-full border">
          <thead>
            <tr>
              <th className="border px-4 py-2">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleAll}
                />
              </th>

              {module.columns
                .filter((col) => col.showInIndex !== false)
                .map((col) => (
                  <th key={col.key} className="px-4 py-2 border">{col.label}</th>
              ))}

              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {models.data.map((row) => (
              <tr key={row.hashid}>
                <td className="border px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selected.includes(row.hashid)}
                    onChange={() => toggleOne(row.hashid)}
                  />
                </td>

                {module.columns 
                  .filter((col) => col.showInIndex !== false)
                  .map((col) => (
                    <td key={col.key} className="px-4 py-2 border">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                ))}

                <td className="border px-4 py-2">
                  {can(`${module.permissionPrefix}.view`) && (
                      <Link
                        href={route(`${module.routePrefix}.show`, row.hashid)}
                        className="text-green-600 hover:text-green-900"
                      >
                        Show
                      </Link>
                    )}
                  {can(`${module.permissionPrefix}.edit`) && (
                    <Link
                      href={route(
                        `${module.routePrefix}.edit`,
                        row.hashid
                      )}
                      className="text-blue-600 m-2"
                    >
                      Edit
                    </Link>
                  )}
                  {can(`${module.permissionPrefix}.delete`) && (
                    <button
                      onClick={() => {
                        if (confirm('Are you sure?')) {
                          router.delete(
                            route(`${module.routePrefix}.destroy`, row.hashid)
                          );
                        }
                      }}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination links={models.links} />
      </div>
    </AppLayout>
  );
}