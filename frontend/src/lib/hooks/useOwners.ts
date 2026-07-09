import useSWR from 'swr';
import { ownersApi } from '../api/owners';
import { Owner, PagedResponse } from '../types/api.types';

export function useOwners(lastName: string = '', page: number = 1) {
  const { data, error, mutate, isLoading } = useSWR<PagedResponse<Owner>>(
    ['/owners', lastName, page],
    () => ownersApi.search(lastName, page)
  );

  return {
    owners: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useOwner(id: number | null) {
  const { data, error, mutate, isLoading } = useSWR<Owner>(
    id ? `/owners/${id}` : null,
    id ? () => ownersApi.getById(id) : null
  );

  return {
    owner: data,
    isLoading,
    isError: error,
    mutate,
  };
}
