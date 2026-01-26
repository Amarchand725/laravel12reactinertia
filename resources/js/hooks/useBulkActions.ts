import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useState } from 'react';

export function useBulkActions(
  rows: any[],
  bulkDeleteRoute: string
) {
  const [selected, setSelected] = useState<string[]>([]);

  const allSelected =
    rows.length > 0 && selected.length === rows.length;

  function toggleAll() {
    setSelected(allSelected ? [] : rows.map((r) => r.hashid));
  }

  function toggleOne(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  }

  function bulkDelete(onSuccess?: () => void) {
    if (!confirm(`Delete ${selected.length} records?`)) return;

    router.delete(route(bulkDeleteRoute), {
      data: { ids: selected },
      preserveScroll: true,
      onSuccess: () => {
        setSelected([]);
        onSuccess?.();
      },
    });
  }

  return {
    selected,
    allSelected,
    toggleAll,
    toggleOne,
    bulkDelete,
  };
}