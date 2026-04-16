import { PaginationMeta, PaginationQuery } from '../types';

// ── Pagination Defaults ───────────────────────

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

// ── Parse Pagination Query ────────────────────

export interface ParsedPagination {
  page: number;
  limit: number;
  skip: number;
  search?: string;
  sortBy: string;
  order: 'asc' | 'desc';
}

export function parsePaginationQuery(
  query: PaginationQuery,
  defaultSortBy: string = 'createdAt'
): ParsedPagination {
  const page = Math.max(parseInt(query.page || '', 10) || DEFAULT_PAGE, 1);
  const rawLimit = parseInt(query.limit || '', 10) || DEFAULT_LIMIT;
  const limit = Math.min(Math.max(rawLimit, 1), MAX_LIMIT);
  const skip = (page - 1) * limit;
  const search = query.search?.trim() || undefined;
  const sortBy = query.sortBy || defaultSortBy;
  const order = query.order === 'asc' ? 'asc' : 'desc';

  return { page, limit, skip, search, sortBy, order };
}

// ── Build Pagination Metadata ─────────────────

export function buildPaginationMeta(
  totalItems: number,
  page: number,
  limit: number
): PaginationMeta {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    currentPage: page,
    perPage: limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
