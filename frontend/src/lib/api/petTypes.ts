import { apiClient } from './client';
import { PetType } from '../types/api.types';

export const petTypesApi = {
  getAll: async (): Promise<PetType[]> => {
    const response = await apiClient.get<PetType[]>('/pet-types');
    return response.data;
  },
};
