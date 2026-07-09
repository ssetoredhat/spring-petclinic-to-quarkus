'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Table, Spinner, Alert } from 'react-bootstrap';
import { useOwner } from '@/lib/hooks/useOwners';
import Link from 'next/link';
import { format } from 'date-fns';

export default function OwnerDetailsPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = Number(params.id);
  const { owner, isLoading, isError } = useOwner(id);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const msg = searchParams.get('message');
    if (msg) {
      setMessage(msg);
      // Auto-hide message after 3 seconds
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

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
      <h2>Owner Information</h2>

      {message && (
        <Alert variant="success" id="success-message">
          {message}
        </Alert>
      )}

      <table className="table table-striped" style={{ borderWidth: 0, borderStyle: 'none' }}>
        <tbody>
          <tr>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Name</th>
            <td style={{ borderWidth: 0, borderStyle: 'none' }}>
              <b>
                {owner.firstName} {owner.lastName}
              </b>
            </td>
          </tr>
          <tr>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Address</th>
            <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.address}</td>
          </tr>
          <tr>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>City</th>
            <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.city}</td>
          </tr>
          <tr>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Telephone</th>
            <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.telephone}</td>
          </tr>
        </tbody>
      </table>

      <Link href={`/owners/${owner.id}/edit`} className="btn btn-primary">
        Edit Owner
      </Link>{' '}
      <Link href={`/owners/${owner.id}/pets/new`} className="btn btn-primary">
        Add New Pet
      </Link>

      <br />
      <br />
      <br />
      <h2>Pets and Visits</h2>

      <table className="table table-striped" style={{ borderWidth: 0, borderStyle: 'none' }}>
        <tbody>
          {owner.pets && owner.pets.length > 0 ? (
            owner.pets.map((pet) => (
              <tr key={pet.id}>
                <td valign="top" style={{ borderWidth: 0, borderStyle: 'none' }}>
                  <dl className="dl-horizontal">
                    <dt>Name</dt>
                    <dd>{pet.name}</dd>
                    <dt>Birth Date</dt>
                    <dd>{format(new Date(pet.birthDate), 'yyyy-MM-dd')}</dd>
                    <dt>Type</dt>
                    <dd>{pet.type.name}</dd>
                  </dl>
                </td>
                <td valign="top" style={{ borderWidth: 0, borderStyle: 'none' }}>
                  <table style={{ borderWidth: 0, borderStyle: 'none', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th style={{ borderWidth: 0, borderStyle: 'none' }}>Visit Date</th>
                        <th style={{ borderWidth: 0, borderStyle: 'none' }}>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pet.visits && pet.visits.length > 0 &&
                        pet.visits.map((visit) => (
                          <tr key={visit.id}>
                            <td style={{ borderWidth: 0, borderStyle: 'none' }}>{format(new Date(visit.date), 'yyyy-MM-dd')}</td>
                            <td style={{ borderWidth: 0, borderStyle: 'none' }}>{visit.description}</td>
                          </tr>
                        ))
                      }
                      <tr>
                        <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                          <Link href={`/owners/${owner.id}/pets/${pet.id}/edit`}>
                            Edit Pet
                          </Link>
                        </td>
                        <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                          <Link href={`/owners/${owner.id}/pets/${pet.id}/visits/new`}>
                            Add Visit
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={2} style={{ borderWidth: 0, borderStyle: 'none' }}>No pets found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
