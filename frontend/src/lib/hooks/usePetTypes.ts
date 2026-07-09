import useSWR from 'swr';
import { petTypesApi } from '../api/petTypes';
import { PetType } from '../types/api.types';

export function usePetTypes() {
  const { data, error, isLoading } = useSWR<PetType[]>('/pet-types', petTypesApi.getAll);

  return {
    petTypes: data,
    isLoading,
    isError: error,
  };
}
