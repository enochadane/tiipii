import React from "react";

import { useListingsContext } from "@/context/ListingsContext";
import { usePagination } from "@/hooks/usePagination";

const Pagination = () => {
  const { paginationData, setPaginationData, setFilters, filters } =
    useListingsContext();

  const calculateDisplayMessage = (
    currentPage: number,
    totalItems: number,
    itemsPerPage: number
  ) => {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    let endIndex = currentPage * itemsPerPage;
    endIndex = endIndex > totalItems ? totalItems : endIndex;
    return { startIndex, endIndex };
  };

  const { startIndex, endIndex } = calculateDisplayMessage(
    paginationData.currentPage,
    paginationData.totalItems,
    paginationData.itemsPerPage
  );

  const handlePageChange = (pageNumber: any) => {
    setPaginationData({
      ...paginationData,
      currentPage: pageNumber,
    });
    setFilters({ ...filters, page: pageNumber });
  };

  const paginationRange = usePagination({
    currentPage: filters.page,
    itemsPerPage: paginationData.itemsPerPage,
    siblingCount: 1,
    totalItems: paginationData.totalItems,
  });

  return (
    <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 px-10 xl:px-16 py-10">
      {paginationRange && paginationData.totalItems > 0 && (
        <div className="text-gray-700 text-base font-medium">
          Showing results {startIndex}-{endIndex} of {paginationData.totalItems}
        </div>
      )}
      <div className="space-x-2 text-base font-semibold text-gray-500">
        {paginationRange?.map((pageNumber) => (
          <button
            key={pageNumber !== "..." ? pageNumber : Math.random() * 10}
            onClick={() => handlePageChange(pageNumber)}
            disabled={filters.page === pageNumber || pageNumber === "..."}
            className={`px-4 py-3 border rounded-lg cursor-pointer ${
              filters.page === pageNumber
                ? "bg-soft-sky-blue text-secondary"
                : ""
            }`}
          >
            {pageNumber}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pagination;
