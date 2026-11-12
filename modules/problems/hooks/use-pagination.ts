import { useState, useMemo } from "react";
import { ITEMS_PER_PAGE } from "../constant";

export function usePagination<T>(
  item: T[] = [],
  itemsPerPage = ITEMS_PER_PAGE,
) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(item.length / itemsPerPage);

  const paginationItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    return item.slice(startIndex, endIndex);
  }, [item, currentPage, itemsPerPage]);

  const displayRange = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, item.length);
    return { start, end, total: item.length };
  }, [currentPage, itemsPerPage, item.length]);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  const resetPage = () => setCurrentPage(1);

  return {
    currentPage,
    totalPages,
    paginationItems,
    displayRange,

    //Navigation
    goToNextPage,
    goToPrevPage,
    goToPage,
    resetPage,

    //Helpers for button states
    canGoNext: currentPage < totalPages,
    canGoPrev: currentPage > 1,
    showPagination: totalPages > 1,
  };
}
