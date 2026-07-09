'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ownerSchema } from '@/lib/schemas/owner.schema';
import { ownersApi } from '@/lib/api/owners';
import { useOwner } from '@/lib/hooks/useOwners';
import type { UpdateOwnerDto } from '@/lib/types/api.types';

export default function EditOwnerPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const { owner, isLoading, isError } = useOwner(id);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateOwnerDto>({
    resolver: zodResolver(ownerSchema),
  });

  // Populate form with existing owner data
  useEffect(() => {
    if (owner) {
      reset({
        firstName: owner.firstName,
        lastName: owner.lastName,
        address: owner.address,
        city: owner.city,
        telephone: owner.telephone,
      });
    }
  }, [owner, reset]);

  const onSubmit = async (data: UpdateOwnerDto) => {
    try {
      setError(null);
      await ownersApi.update(id, data);
      router.push(`/owners/${id}?message=Owner Values Updated`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update owner');
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (isError || !owner) {
    return (
      <Alert variant="danger">
        Failed to load owner details. Please try again later.
      </Alert>
    );
  }

  return (
    <div>
      <h2>Owner</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit(onSubmit)} className="form-horizontal" id="add-owner-form">
        <Form.Group className="form-group has-feedback">
          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">First Name</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('firstName')}
                isInvalid={!!errors.firstName}
              />
              <Form.Control.Feedback type="invalid">
                {errors.firstName?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Last Name</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('lastName')}
                isInvalid={!!errors.lastName}
              />
              <Form.Control.Feedback type="invalid">
                {errors.lastName?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Address</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('address')}
                isInvalid={!!errors.address}
              />
              <Form.Control.Feedback type="invalid">
                {errors.address?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">City</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('city')}
                isInvalid={!!errors.city}
              />
              <Form.Control.Feedback type="invalid">
                {errors.city?.message}
              </Form.Control.Feedback>
            </div>
          </div>

          <div className="form-group">
            <Form.Label className="col-sm-2 control-label">Telephone</Form.Label>
            <div className="col-sm-10">
              <Form.Control
                type="text"
                {...register('telephone')}
                isInvalid={!!errors.telephone}
              />
              <Form.Control.Feedback type="invalid">
                {errors.telephone?.message}
              </Form.Control.Feedback>
            </div>
          </div>
        </Form.Group>

        <Form.Group className="form-group">
          <div className="col-sm-offset-2 col-sm-10">
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Updating...' : 'Update Owner'}
            </Button>
          </div>
        </Form.Group>
      </Form>
    </div>
  );
}
