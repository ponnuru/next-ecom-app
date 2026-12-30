'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  basePath?: string;
}

export function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  basePath = '/products',
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage <= 2) {
        end = 4;
      } else if (currentPage >= totalPages - 1) {
        start = totalPages - 3;
      }

      if (start > 2) {
        pages.push('...');
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages - 1) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const PageButton = ({ page, children }: { page: number | string; children: ReactNode }) => {
    const isActive = currentPage === page;
    const isEllipsis = page === '...';

    if (isEllipsis) {
      return <span className="px-3 py-2 text-gray-500">...</span>;
    }

    const href = isActive ? '#' : `${basePath}?page=${page}`;
    const className = `px-3 py-2 rounded-md transition-colors ${
      isActive
        ? 'bg-blue-600 text-white font-semibold cursor-default'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 cursor-pointer'
    }`;

    return isActive ? (
      <span className={className}>{children}</span>
    ) : (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  };

  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;

  return (
    <div className="flex justify-center items-center gap-2 my-8">
      {currentPage > 1 ? (
        <Link
          href={`${basePath}?page=${prevPage}`}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
        >
          Previous
        </Link>
      ) : (
        <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md opacity-50 cursor-not-allowed">
          Previous
        </span>
      )}

      <div className="flex gap-1">
        {getPageNumbers().map((page, index) => (
          <PageButton key={index} page={page}>
            {page}
          </PageButton>
        ))}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={`${basePath}?page=${nextPage}`}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
        >
          Next
        </Link>
      ) : (
        <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md opacity-50 cursor-not-allowed">
          Next
        </span>
      )}
    </div>
  );
}
