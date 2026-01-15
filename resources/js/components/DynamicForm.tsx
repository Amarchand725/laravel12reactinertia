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
    <form onSubmit={handleSubmit} className="space-y-6 mt-4 max-w-md">
      {fields.map((field) => {
        // Checkbox field
        if (field.type === 'checkbox' && field.options) {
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