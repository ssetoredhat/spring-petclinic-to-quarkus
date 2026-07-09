'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Form, Button, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ownerSchema } from '@/lib/schemas/owner.schema';
import { ownersApi } from '@/lib/api/owners';
import type { CreateOwnerDto } from '@/lib/types/api.types';

export default function AddOwnerPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateOwnerDto>({
    resolver: zodResolver(ownerSchema),
  });

  const onSubmit = async (data: CreateOwnerDto) => {
    try {
      setError(null);
      const response = await ownersApi.create(data);
      router.push(`/owners/${response.data.id}?message=New Owner Created`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create owner');
    }
  };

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
              {isSubmitting ? 'Adding...' : 'Add Owner'}
            </Button>
          </div>
        </Form.Group>
      </Form>
    </div>
  );
}
