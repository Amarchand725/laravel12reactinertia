import React, { FormEvent } from 'react';
import { useForm } from '@inertiajs/react';
import { FormField } from '@/modules/types';

interface DynamicFormProps {
  fields: FormField[];
  initialData?: Record<string, any>;
  submitUrl: string;
  method?: 'post' | 'put';
  submitLabel?: string;
}

export default function DynamicForm({
  fields,
  initialData = {},
  submitUrl,
  method = 'post',
  submitLabel = 'Submit',
}: DynamicFormProps) {
  const form = useForm(initialData);

  function handleCheckChange(field: string, value: string, checked: boolean) {
    if (!form.data[field]) form.setData(field, []);
    const arr = form.data[field] as string[];
    form.setData(field, checked ? [...arr, value] : arr.filter((v) => v !== value));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (method === 'post') form.post(submitUrl);
    else form.put(submitUrl);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mt-4 w-full">
      {fields.map((field) => {
        // Checkbox field
        if (field.type === 'checkbox' && field.isPermission && field.options) {
          return (
            <div key={field.key} className="overflow-x-auto">
              <table className="table-auto border-collapse border border-gray-300 w-full text-left">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={
                            Object.values(field.options).flat().every(p =>
                              (form.data[field.key] || []).includes(p.name)
                            )
                          }
                          onChange={() => {
                            const selected = form.data[field.key] || [];
                            const allPermissions = Object.values(field.options)
                              .flat()
                              .map(p => p.name);
                            const allSelected = allPermissions.every(p => selected.includes(p));
                            form.setData(
                              field.key,
                              allSelected ? [] : allPermissions
                            );
                          }}
                          className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2"
                        />
                        Select All
                      </label>
                    </th>
                    <th className="border p-2">Module Name</th>
                    <th className="border p-2">Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(field.options).map(([module, perms]) => (
                    <tr key={module} className="border-t">
                      {/* Module Checkbox */}
                      <td className="border p-2 text-center">
                        <input
                          type="checkbox"
                          checked={perms.every(p => (form.data[field.key] || []).includes(p.name))}
                          onChange={() => {
                            const selected = form.data[field.key] || [];
                            const names = perms.map(p => p.name);
                            const allSelected = names.every(n => selected.includes(n));
                            form.setData(
                              field.key,
                              allSelected
                                ? selected.filter(n => !names.includes(n))
                                : [...new Set([...selected, ...names])]
                            );
                          }}
                          className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2"
                        />
                      </td>

                      {/* Module Name */}
                      <td className="border p-2 font-semibold">{module.toUpperCase()}</td>

                      {/* Permissions */}
                      <td className="border p-2">
                        <div className="flex flex-wrap gap-4">
                          {perms.map(permission => (
                            <label key={permission.id} className="flex items-center gap-1">
                              <input
                                type="checkbox"
                                checked={(form.data[field.key] || []).includes(permission.name)}
                                onChange={() => {
                                  const selected = form.data[field.key] || [];
                                  if (selected.includes(permission.name)) {
                                    form.setData(
                                      field.key,
                                      selected.filter(p => p !== permission.name)
                                    );
                                  } else {
                                    form.setData(field.key, [...selected, permission.name]);
                                  }
                                }}
                                className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2"
                              />
                              {permission.name.split('.')[1].toUpperCase()}
                            </label>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {form.errors[field.key] && (
                <p className="text-red-500 text-sm mt-1">{form.errors[field.key]}</p>
              )}
            </div>
          );
        }else if (field.type === 'checkbox' && field.options) {
          return (
            <div key={field.key} className="grid gap-2">
              <label className="text-sm font-medium">{field.label}</label>
                {field.options.map((opt) => (
                <label key={opt} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    value={opt}
                    checked={(form.data[field.key] || []).includes(opt)}
                    onChange={(e) => handleCheckChange(field.key, opt, e.target.checked)}
                    className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2"
                  />
                  <span className="text-gray-800">{opt}</span>
                </label>
              ))}
              {form.errors[field.key] && (
                <p className="text-red-500 text-sm mt-1">{form.errors[field.key]}</p>
              )}
            </div>
          );
        }

        // Default input field
        return (
          <div key={field.key} className="grid gap-2">
            <label htmlFor={field.key}>{field.label}</label>
            <input
              id={field.key}
              type={field.type || 'text'}
              value={form.data[field.key] || ''}
              onChange={(e) => form.setData(field.key, e.target.value)}
              className="mt-2 block w-full"
              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
            {form.errors[field.key] && (
              <p className="text-red-500 text-sm mt-1">{form.errors[field.key]}</p>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
      >
        {form.processing ? 'Submitting...' : submitLabel}
      </button>
    </form>
  );
}