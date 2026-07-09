'use client';

import { useState } from 'react';
import { Table, Spinner, Alert } from 'react-bootstrap';
import { useVets } from '@/lib/hooks/useVets';
import Pagination from '@/components/common/Pagination';

export default function VetsPage() {
  const [page, setPage] = useState(1);
  const { vets, isLoading, isError } = useVets(page);

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="danger">
        Failed to load veterinarians. Please try again later.
      </Alert>
    );
  }

  return (
    <div>
      <h2>Veterinarians</h2>

      <table id="vets" className="table table-striped" style={{ borderWidth: 0, borderStyle: 'none' }}>
        <thead>
          <tr>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Name</th>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Specialties</th>
          </tr>
        </thead>
        <tbody>
          {vets?.content.map((vet) => (
            <tr key={vet.id}>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                {vet.firstName} {vet.lastName}
              </td>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                {vet.specialties.length > 0
                  ? vet.specialties.map((s) => s.name).join(' ')
                  : 'none'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {vets && vets.totalPages > 1 && (
        <Pagination
          currentPage={vets.currentPage}
          totalPages={vets.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
