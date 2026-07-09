import useSWR from 'swr';
import { vetsApi } from '../api/vets';
import { Vet, PagedResponse } from '../types/api.types';

export function useVets(page: number = 1) {
  const { data, error, isLoading } = useSWR<PagedResponse<Vet>>(
    ['/vets', page],
    () => vetsApi.getPaged(page)
  );

  return {
    vets: data,
    isLoading,
    isError: error,
  };
}

export function useAllVets() {
  const { data, error, isLoading } = useSWR<Vet[]>('/vets/all', vetsApi.getAll);

  return {
    vets: data,
    isLoading,
    isError: error,
  };
}
