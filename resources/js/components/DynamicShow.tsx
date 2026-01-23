interface DynamicShowProps {
  module: any;
  record: Record<string, any>;
}

export default function DynamicShow({ module, record }: DynamicShowProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border">
        <tbody>
          {module.columns.map((col: any) => {
            const value = record[col.key];

            /**
             * 🔐 PERMISSIONS (Role show page)
             */
            if (col.key === 'permissions' && record.permission_options) {
              const permissionOptions = record.permission_options;

              return (
                <tr key={col.key} className="border-b">
                  <th className="px-4 py-2 bg-gray-50 w-1/4">{col.label}</th>
                  <td className="px-4 py-2">
                    <table className="border w-full">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-2">Module</th>
                          <th className="border p-2">Permissions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(permissionOptions).map(
                          ([moduleName, perms]: any) => (
                            <tr key={moduleName}>
                              <td className="border p-2 font-semibold">
                                {moduleName}
                              </td>
                              <td className="border p-2 flex gap-4">
                                {perms.map((p: any) => (
                                  <span key={p.id}>
                                    ✔ {p.name.split('.')[1].toUpperCase()}
                                  </span>
                                ))}
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </td>
                </tr>
              );
            }

            /**
             * 👤 ROLES (User show page)
             */
            if (col.key === 'roles' && Array.isArray(value)) {
              return (
                <tr key={col.key} className="border-b">
                  <th className="px-4 py-2 bg-gray-50 w-1/4">
                    {col.label}
                  </th>
                  <td className="px-4 py-2">
                    <div className="flex flex-wrap gap-2">
                      {value.length > 0 ? (
                        value.map((role: any) => (
                          <span
                            key={role.id}
                            className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
                          >
                            {role.name}
                          </span>
                        ))
                      ) : (
                        <span>-</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            }

            /**
             * 🧱 DEFAULT
             */
            return (
              <tr key={col.key} className="border-b">
                <th className="px-4 py-2 bg-gray-50 w-1/4">
                  {col.label}
                </th>
                <td className="px-4 py-2">{value ?? '-'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}