import { apiClient } from './client';
import { Owner, PagedResponse, CreateOwnerDto, UpdateOwnerDto } from '../types/api.types';

export const ownersApi = {
  search: async (lastName: string = '', page: number = 1): Promise<PagedResponse<Owner>> => {
    const response = await apiClient.get<PagedResponse<Owner>>('/owners', {
      params: { lastName, page },
    });
    return response.data;
  },

  getById: async (id: number): Promise<Owner> => {
    const response = await apiClient.get<Owner>(`/owners/${id}`);
    return response.data;
  },

  create: async (owner: CreateOwnerDto) => {
    const response = await apiClient.post<Owner>('/owners', owner);
    return response;
  },

  update: async (id: number, owner: UpdateOwnerDto): Promise<Owner> => {
    const response = await apiClient.put<Owner>(`/owners/${id}`, owner);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/owners/${id}`);
  },
};
