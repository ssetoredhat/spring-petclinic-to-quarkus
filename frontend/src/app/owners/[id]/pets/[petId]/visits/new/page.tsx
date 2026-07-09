'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { visitSchema } from '@/lib/schemas/visit.schema';
import { visitsApi } from '@/lib/api/visits';
import { petsApi } from '@/lib/api/pets';
import { useOwner } from '@/lib/hooks/useOwners';
import type { CreateVisitDto, Pet } from '@/lib/types/api.types';

export default function AddVisitPage() {
  const params = useParams();
  const router = useRouter();
  const ownerId = Number(params.id);
  const petId = Number(params.petId);
  const { owner, isLoading: ownerLoading, isError: ownerError } = useOwner(ownerId);
  const [pet, setPet] = useState<Pet | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingPet, setIsLoadingPet] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateVisitDto>({
    resolver: zodResolver(visitSchema),
  });

  // Fetch pet data
  useEffect(() => {
    const fetchPet = async () => {
      try {
        setIsLoadingPet(true);
        const petData = await petsApi.getById(ownerId, petId);
        setPet(petData);
      } catch (err) {
        setError('Failed to load pet details');
      } finally {
        setIsLoadingPet(false);
      }
    };
    fetchPet();
  }, [ownerId, petId]);

  const onSubmit = async (data: CreateVisitDto) => {
    try {
      setError(null);
      await visitsApi.create(ownerId, petId, data);
      router.push(`/owners/${ownerId}?message=New Visit Added`);
    } catch (err: any) {
      console.error('Visit creation error:', err.response?.data);
      const errorMessage = err.response?.data?.message || 'Failed to add visit';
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

  if (ownerError || !owner || !pet) {
    return (
      <Alert variant="danger">
        Failed to load owner or pet details. Please try again later.
      </Alert>
    );
  }

  return (
    <div>
      <h2>New Visit</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit(onSubmit)} className="form-horizontal">
        <Form.Group className="form-group has-feedback">
          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Pet</Form.Label>
            <div className="col-sm-10">
              <span>{pet.name}</span>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Date</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="date"
                {...register('date')}
                isInvalid={!!errors.date}
              />
              <Form.Control.Feedback type="invalid">
                {errors.date?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Description</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('description')}
                isInvalid={!!errors.description}
              />
              <Form.Control.Feedback type="invalid">
                {errors.description?.message}
              </Form.Control.Feedback>
            </div>
          </div>
        </Form.Group>

        <Form.Group className="form-group">
          <div className="col-sm-offset-2 col-sm-10">
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Visit'}
            </Button>
          </div>
        </Form.Group>
      </Form>
    </div>
  );
}
