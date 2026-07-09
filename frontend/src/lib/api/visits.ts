import { apiClient } from './client';
import { Visit, CreateVisitDto } from '../types/api.types';

export const visitsApi = {
  getByPet: async (ownerId: number, petId: number): Promise<Visit[]> => {
    const response = await apiClient.get<Visit[]>(`/owners/${ownerId}/pets/${petId}/visits`);
    return response.data;
  },

  create: async (ownerId: number, petId: number, visit: CreateVisitDto): Promise<Visit> => {
    const response = await apiClient.post<Visit>(`/owners/${ownerId}/pets/${petId}/visits`, visit);
    return response.data;
  },
};
