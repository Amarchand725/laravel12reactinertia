import { Link } from '@inertiajs/react';

interface PaginationProps {
  links: {
    url: string | null;
    label: string;
    active: boolean;
  }[];
}

export default function Pagination({ links }: PaginationProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {links.map((link, index) => (
        <Link
          key={index}
          href={link.url || ''}
          preserveScroll
          className={`px-3 py-1 rounded border text-sm
            ${link.active ? 'bg-blue-600 text-white' : 'bg-white'}
            ${!link.url ? 'opacity-50 pointer-events-none' : ''}
          `}
          dangerouslySetInnerHTML={{ __html: link.label }}
        />
      ))}
    </div>
  );
}