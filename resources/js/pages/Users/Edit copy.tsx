import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Edit',
        href: '/users/edit',
    },
];

export default function Edit({ user, userRoles, roles }) {
    const {data, setData, errors, processing, put} = useForm({
        'name': user.name || '',
        'email': user.email || '',
        'password': '',
        'roles': userRoles || []
    });

    function submit(e){
        e.preventDefault();
        put(route('users.update', user.id));
    }

    function handleCheckChange(roleName, checked){
        if(checked){
            setData("roles", [...data.roles, roleName]);
        }else{
            setData("roles", data.roles.filter(name => name != roleName));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Edit" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="col-sm-2">
                    <Link
                        href={route('users.index')}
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
                        <label htmlFor="email">Email: </label>
                        <input 
                            id='email'
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className='mt-2 block w-full'
                            placeholder='Enter your email'
                            type="email"  />
                        {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email}</p>}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="password">Password: </label>
                        <input 
                            id='password'
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className='mt-2 block w-full'
                            placeholder='Enter password'
                            type="password"  />
                        {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password}</p>}
                    </div>

                    <div className="grid gap-2">
                        <label 
                            htmlFor="permissions"
                            className='text-sm leading-none font-medium select-none '
                        >
                            Roles: 
                        </label>
                        {roles.map((role) =>
                            <label key={role} className='flex items-center space-x-2'>
                                <input type="checkbox" 
                                    id={role}
                                    value={role}
                                    checked={data.roles.includes(role)}
                                    onChange={(e) => handleCheckChange(role, e.target.checked)}
                                    className='form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-2'
                                />
                                <span className='text-gray-800 text-capitalize'>{role}</span>
                            </label>
                        )}
                        {errors.roles && <p className='text-red-500 text-sm mt-1'>{errors.roles}</p>}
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
