import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useState, useEffect } from 'react';

interface Props {
  routeName: string;
  search: string;
  perPage: number;
  title: string;
  debounceTime?: number; // optional, default 500ms
}

export default function ListFilters({
  routeName,
  search: initialSearch,
  perPage,
  title,
  debounceTime = 500,
}: Props) {
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    const handler = setTimeout(() => {
      router.get(
        route(routeName),
        { search, per_page: perPage },
        { preserveState: true, replace: true }
      );
    }, debounceTime);

    return () => clearTimeout(handler);
  }, [search, perPage]);

  return (
    <div className="flex justify-between items-center mb-4">
      {/* Per page */}
      <div>
        <label className="mr-2">Show:</label>
        <select
          value={perPage}
          onChange={(e) => {
            const value = Number(e.target.value);
            router.get(
              route(routeName),
              { search, per_page: value },
              { preserveState: true, replace: true }
            );
          }}
          className="border rounded px-2 py-1"
        >
          {[5, 10, 25, 50, 100].map((n) => (
            <option key={n} value={n}>
              {n} records
            </option>
          ))}
        </select>
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={`Search ${title}`}
        className="border rounded px-3 py-2"
      />
    </div>
  );
}