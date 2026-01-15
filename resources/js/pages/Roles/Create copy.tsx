import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Role Create',
        href: route('roles.create'),
    },
];

export default function Create({ permissions }) {
    const {data, setData, errors, processing, post} = useForm({
        'name': '',
        'permissions': []
    });

    function submit(e){
        e.preventDefault();
        post(route('roles.store'));
    }

    function handleCheckChange(permissionName, checked){
        if(checked){
            setData("permissions", [...data.permissions, permissionName]);
        }else{
            setData("permissions", data.permissions.filter(name => name != permissionName));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Create" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="col-sm-2">
                    <Link
                        href={route('roles.index')}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Back
                    </Link>
                </div>
                <form onSubmit={submit} className='space-y-6 mt-4 max-w-md max-auto'>
                    <div className="grid gap-2">
                        <label htmlFor="name">Name: </label>
                        <input 
                            id='name'
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className='mt-2 block w-full'
                            placeholder='Enter your name'
                            type="text"  />
                        {errors.name && <p className='text-red-500 text-sm mt-1'>{errors.name}</p>}
                    </div>

                    <div className="grid gap-2">
                        <label 
                            htmlFor="permissions"
                            className='text-sm leading-none font-medium select-none '
                        >
                            Permissions: 
                        </label>
                        {permissions.map((permission) =>
                            <label key={permission} className='flex items-center space-x-2'>
                                <input type="checkbox" 
                                    id={permission}
                                    value={permission}
                                    onChange={(e) => handleCheckChange(permission, e.target.checked)}
                                    className='form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2'
                                />
                                <span className='text-gray-800 text-capitalize'>{permission}</span>
                            </label>
                        )}
                        {errors.permissions && <p className='text-red-500 text-sm mt-1'>{errors.permissions}</p>}
                    </div>


                    <button 
                        type='submit' 
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                    >
                        {processing ? 'Submitting...' : 'Submit'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}