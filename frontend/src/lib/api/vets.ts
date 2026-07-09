import { apiClient } from './client';
import { Vet, PagedResponse } from '../types/api.types';

export const vetsApi = {
  getAll: async (): Promise<Vet[]> => {
    const response = await apiClient.get<Vet[]>('/vets/all');
    return response.data;
  },

  getPaged: async (page: number = 1): Promise<PagedResponse<Vet>> => {
    const response = await apiClient.get<PagedResponse<Vet>>('/vets', {
      params: { page },
    });
    return response.data;
  },
};
