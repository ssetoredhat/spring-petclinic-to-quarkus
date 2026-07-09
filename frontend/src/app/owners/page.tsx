'use client';

import { useState, useEffect } from 'react';
import { Table, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { useOwners } from '@/lib/hooks/useOwners';
import Pagination from '@/components/common/Pagination';
import Link from 'next/link';

export default function OwnersPage() {
  const [lastName, setLastName] = useState('');
  const [searchLastName, setSearchLastName] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const { owners, isLoading, isError } = useOwners(searchLastName || '', page);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchLastName(lastName);
    setPage(1);
  };

  // Show search form if no search has been performed
  if (searchLastName === null && !isLoading) {
    return (
      <div>
        <h2>Find Owners</h2>

        <Form onSubmit={handleSubmit} className="form-horizontal" id="search-owner-form">
          <Form.Group className="form-group">
            <div className="control-group" id="lastNameGroup">
              <Form.Label className="col-sm-2 control-label">Last name</Form.Label>
              <div className="col-sm-10">
                <Form.Control
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  maxLength={80}
                />
              </div>
            </div>
          </Form.Group>
          <Form.Group className="form-group">
            <div className="col-sm-offset-2 col-sm-10">
              <Button type="submit" variant="primary">
                Find Owner
              </Button>
            </div>
          </Form.Group>

          <Link href="/owners/new" className="btn btn-primary">
            Add Owner
          </Link>
        </Form>
      </div>
    );
  }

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
        Failed to load owners. Please try again later.
      </Alert>
    );
  }

  return (
    <div>
      <h2>Owners</h2>

      <table id="owners" className="table table-striped" style={{ borderWidth: 0, borderStyle: 'none' }}>
        <thead>
          <tr>
            <th style={{ width: '150px', borderWidth: 0, borderStyle: 'none' }}>Name</th>
            <th style={{ width: '200px', borderWidth: 0, borderStyle: 'none' }}>Address</th>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>City</th>
            <th style={{ width: '120px', borderWidth: 0, borderStyle: 'none' }}>Telephone</th>
            <th style={{ borderWidth: 0, borderStyle: 'none' }}>Pets</th>
          </tr>
        </thead>
        <tbody>
          {owners?.content.map((owner) => (
            <tr key={owner.id}>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                <Link href={`/owners/${owner.id}`}>
                  {owner.firstName} {owner.lastName}
                </Link>
              </td>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.address}</td>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.city}</td>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>{owner.telephone}</td>
              <td style={{ borderWidth: 0, borderStyle: 'none' }}>
                {owner.pets && owner.pets.length > 0
                  ? owner.pets.map((pet) => pet.name).join(', ')
                  : ''}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {owners && owners.totalPages > 1 && (
        <Pagination
          currentPage={owners.currentPage}
          totalPages={owners.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
