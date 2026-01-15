import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function Error403() {
    return (
        <>
            <Head title="403 | Permission Denied" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
                <h1 className="text-6xl font-bold text-red-600">403</h1>
                <p className="mt-4 text-lg text-gray-700">
                    You do not have permission to access this page.
                </p>

                <Link
                    href={route('dashboard')}
                    className="mt-6 text-blue-600 underline"
                >
                    Go back to Dashboard
                </Link>
            </div>
        </>
    );
}