// API Type Definitions for PetClinic

export interface PetType {
  id: number;
  name: string;
}

export interface Specialty {
  id: number;
  name: string;
}

export interface Visit {
  id?: number;
  date: string; // ISO date string (yyyy-MM-dd)
  description: string;
}

export interface Pet {
  id?: number;
  name: string;
  birthDate: string; // ISO date string (yyyy-MM-dd)
  type: PetType;
  visits?: Visit[];
}

export interface Owner {
  id?: number;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  telephone: string;
  pets?: Pet[];
}

export interface Vet {
  id: number;
  firstName: string;
  lastName: string;
  specialties: Specialty[];
}

export interface PagedResponse<T> {
  content: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  errors?: FieldError[];
}

export interface FieldError {
  field: string;
  message: string;
}

// Form types (without readonly fields like id)
export type CreateOwnerDto = Omit<Owner, 'id' | 'pets'>;
export type UpdateOwnerDto = Omit<Owner, 'pets'>;
export type CreatePetDto = Omit<Pet, 'id' | 'type' | 'visits'> & {
  petTypeId: number;
};
export type UpdatePetDto = Omit<Pet, 'type' | 'visits'> & {
  petTypeId: number;
};
export type CreateVisitDto = Omit<Visit, 'id'>;
