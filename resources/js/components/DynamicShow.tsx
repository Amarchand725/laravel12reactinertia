interface DynamicShowProps {
  module: any;
  record: Record<string, any>;
}

export default function DynamicShow({ module, record }: DynamicShowProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border">
        <tbody>
          {module.columns.map((col: any) => (
            <tr key={col.key} className="border-b">
              <th className="px-4 py-2 text-left font-medium bg-gray-50 w-1/4">
                {col.label}
              </th>
              <td className="px-4 py-2">
                {col.render
                  ? col.render(record)
                  : record[col.key] ?? '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}