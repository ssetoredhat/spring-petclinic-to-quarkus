import { apiClient } from './client';
import { Pet, CreatePetDto, UpdatePetDto } from '../types/api.types';

export const petsApi = {
  getById: async (ownerId: number, petId: number): Promise<Pet> => {
    const response = await apiClient.get<Pet>(`/owners/${ownerId}/pets/${petId}`);
    return response.data;
  },

  create: async (ownerId: number, pet: CreatePetDto): Promise<Pet> => {
    const response = await apiClient.post<Pet>(`/owners/${ownerId}/pets`, pet);
    return response.data;
  },

  update: async (ownerId: number, petId: number, pet: UpdatePetDto): Promise<Pet> => {
    const response = await apiClient.put<Pet>(`/owners/${ownerId}/pets/${petId}`, pet);
    return response.data;
  },

  delete: async (ownerId: number, petId: number): Promise<void> => {
    await apiClient.delete(`/owners/${ownerId}/pets/${petId}`);
  },
};
