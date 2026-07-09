'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { petSchema, type PetFormData } from '@/lib/schemas/pet.schema';
import { petsApi } from '@/lib/api/pets';
import { petTypesApi } from '@/lib/api/petTypes';
import { useOwner } from '@/lib/hooks/useOwners';
import type { PetType } from '@/lib/types/api.types';

export default function EditPetPage() {
  const params = useParams();
  const router = useRouter();
  const ownerId = Number(params.id);
  const petId = Number(params.petId);
  const { owner, isLoading: ownerLoading, isError: ownerError } = useOwner(ownerId);
  const [petTypes, setPetTypes] = useState<PetType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingPet, setIsLoadingPet] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PetFormData>({
    resolver: zodResolver(petSchema),
  });

  // Fetch pet types
  useEffect(() => {
    const fetchPetTypes = async () => {
      try {
        const types = await petTypesApi.getAll();
        setPetTypes(types);
      } catch (err) {
        setError('Failed to load pet types');
      }
    };
    fetchPetTypes();
  }, []);

  // Fetch pet data
  useEffect(() => {
    const fetchPet = async () => {
      try {
        setIsLoadingPet(true);
        const pet = await petsApi.getById(ownerId, petId);
        reset({
          name: pet.name,
          birthDate: pet.birthDate,
          petTypeId: String(pet.type.id),
        });
      } catch (err) {
        setError('Failed to load pet details');
      } finally {
        setIsLoadingPet(false);
      }
    };
    fetchPet();
  }, [ownerId, petId, reset]);

  const onSubmit = async (data: PetFormData) => {
    try {
      setError(null);
      const petData = {
        id: petId,
        name: data.name,
        birthDate: data.birthDate,
        petTypeId: Number(data.petTypeId),
      };
      await petsApi.update(ownerId, petId, petData);
      router.push(`/owners/${ownerId}?message=Pet Values Updated`);
    } catch (err: any) {
      console.error('Pet update error:', err.response?.data);
      const errorMessage = err.response?.data?.message || 'Failed to update pet';
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors && fieldErrors.length > 0) {
        const errorDetails = fieldErrors.map((e: any) => `${e.field}: ${e.message}`).join(', ');
        setError(`${errorMessage}: ${errorDetails}`);
      } else {
        setError(errorMessage);
      }
    }
  };

  if (ownerLoading || isLoadingPet) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (ownerError || !owner) {
    return (
      <Alert variant="danger">
        Failed to load owner details. Please try again later.
      </Alert>
    );
  }

  return (
    <div>
      <h2>Pet</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit(onSubmit)} className="form-horizontal">
        <Form.Group className="form-group has-feedback">
          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Owner</Form.Label>
            <div className="col-sm-10">
              <span>
                {owner.firstName} {owner.lastName}
              </span>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Name</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('name')}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Birth Date</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="date"
                {...register('birthDate')}
                isInvalid={!!errors.birthDate}
              />
              <Form.Control.Feedback type="invalid">
                {errors.birthDate?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Type</Form.Label>
            <div className="col-sm-10">
              <Form.Select {...register('petTypeId')} isInvalid={!!errors.petTypeId}>
                <option value="">Select...</option>
                {petTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.petTypeId?.message}
              </Form.Control.Feedback>
            </div>
          </div>
        </Form.Group>

        <Form.Group className="form-group">
          <div className="col-sm-offset-2 col-sm-10">
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Updating...' : 'Update Pet'}
            </Button>
          </div>
        </Form.Group>
      </Form>
    </div>
  );
}
