import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { can } from '@/lib/can';
import { route } from 'ziggy-js';
import { UsersModule } from '@/modules/modules'; // swap for RolesModule, ProductsModule
import Pagination from '@/components/Pagination';
import { useState } from 'react';

export default function Index({ models, filters }) {
  const moduleConfig = UsersModule; // change module dynamically

  // 🔍 Search state
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState(filters?.search || '');
  const [perPage, setPerPage] = useState(filters?.per_page || 10);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearch(value);

    router.get(
      route(`${moduleConfig.routePrefix}.index`),
      { search: value, per_page: perPage },
      { preserveState: true, replace: true }
    );
  }

  function handlePerPageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = Number(e.target.value);
    setPerPage(value);

    router.get(
      route(`${moduleConfig.routePrefix}.index`),
      { search, per_page: value },
      { preserveState: true, replace: true }
    );
  }

  const allSelected =
    models.data.length > 0 && selected.length === models.data.length;

  function toggleSelectAll() {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(models.data.map((row: any) => row.hashid));
    }
  }

  function toggleSingle(id: number) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  }

  return (
    <AppLayout breadcrumbs={[{ title: moduleConfig.title, href: '' }]}>
      <Head title={moduleConfig.title} />

      <div className="p-4">
        {/* Add button */}
        {can(`${moduleConfig.permissionPrefix}.create`) && (
          <Link
            href={route(`${moduleConfig.routePrefix}.create`)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block"
          >
            Add {moduleConfig.singular}
          </Link>
        )}

        {selected.length > 0 && can(`${moduleConfig.permissionPrefix}.bulk-delete`) && (
          <button
            onClick={() => {
              if (!confirm(`Delete ${selected.length} records?`)) return;

              router.delete(
                route(`${moduleConfig.routePrefix}.bulk-delete`),
                {
                  data: { ids: selected },
                  preserveScroll: true,
                  onSuccess: () => setSelected([]),
                }
              );
            }}
            className="bg-red-600 text-white px-4 py-2 rounded mb-3 ml-2"
          >
            Delete Selected ({selected.length})
          </button>
        )}

        {/* Controls: Records per page & Search */}
        <div className="flex justify-between items-center mb-4">
          {/* Records per page dropdown */}
          <div>
            <label className="mr-2">Show:</label>
            <select
              value={perPage}
              onChange={handlePerPageChange} // no useEffect needed
              className="border rounded px-2 py-1"
            >
              {[5, 10, 25, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n} records
                </option>
              ))}
            </select>
          </div>
        </div>
        {/* Live Search */}
        <div>
          <input
            type="text"
            value={search}
            onChange={handleSearchChange} // no useEffect needed
            placeholder={`Search ${moduleConfig.title}`}
            className="border rounded px-3 py-2"
          />
        </div>

        {/* Table */}
        <table className="min-w-full mt-4 border">
          <thead>
            <tr>
              <th className="px-4 py-2 border">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                />
              </th>
              {moduleConfig.columns.map((col) => (
                <th key={col.key} className="px-4 py-2 border">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(models.data) &&
              models.data.map((row: any) => (
                <tr key={row.hashid}>
                  <td className="px-4 py-2 border">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.hashid)}
                      onChange={() => toggleSingle(row.hashid)}
                    />
                  </td>
                  {moduleConfig.columns.map((col) => (
                    <td key={col.key} className="px-4 py-2 border">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}

                  <td className="px-4 py-2 border">
                    {can(`${moduleConfig.permissionPrefix}.view`) && (
                      <Link
                        href={route(`${moduleConfig.routePrefix}.show`, row.hashid)}
                        className="text-green-600 hover:text-green-900"
                      >
                        Show
                      </Link>
                    )}
                    {can(`${moduleConfig.permissionPrefix}.edit`) && (
                      <Link
                        href={route(`${moduleConfig.routePrefix}.edit`, row.hashid)}
                        className="ml-2 text-blue-600 hover:text-blue-900"
                      >
                        Edit
                      </Link>
                    )}
                    {can(`${moduleConfig.permissionPrefix}.delete`) && (
                      <button
                        onClick={() => {
                          if (confirm('Are you sure?')) {
                            router.delete(
                              route(`${moduleConfig.routePrefix}.destroy`, row.hashid)
                            );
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

        {/* 👇 Pagination */}
        {models.links && <Pagination links={models.links} />}
      </div>
    </AppLayout>
  );
}
