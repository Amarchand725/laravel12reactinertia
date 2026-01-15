import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { can } from '@/lib/can';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles List',
        href: '/roles',
    },
];

export default function Index({ models }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Roles List" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="col-sm-2">
                    {can('role-create') && 
                    <Link
                        href={route('roles.create')}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Add Role
                    </Link>}
                </div>
                <div className='overflow-x-auto'>
                    <table className='min-w-full divide-y divide-gray-200'>
                        <thead className='bg-gray-50'>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permissions</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </thead>
                        <tbody>
                            {models.map(({id, name, created_at, permissions}) =>(
                                <tr key={id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {permissions.map((permission) => 
                                            <span 
                                                key={permission.id}
                                                className='mr-1 bg-green-600 text-white text-xs'
                                            >
                                            {permission.name}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{created_at}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {can('role-view') &&
                                        <Link
                                            href={route('roles.show', id)}
                                            className="text-green-600 hover:text-blue-900 mr-2"
                                        >
                                            Show
                                        </Link>}
                                        {can('role-edit') &&
                                        <Link
                                            href={route('roles.edit', id)}
                                            className="text-blue-600 hover:text-blue-900"
                                        >
                                            Edit
                                        </Link>}
                                        {can('role-delete') &&
                                        <button
                                            onClick={() => {
                                                if (confirm('Are you sure?')) {
                                                    router.delete(route('roles.destroy', id));
                                                }
                                            }}
                                            className="ml-2 text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
