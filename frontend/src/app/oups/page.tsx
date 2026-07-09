'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

export default function ErrorPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const triggerError = async () => {
      try {
        // Call Spring Boot /api/oups endpoint to trigger server-side error
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
        await axios.get(`${apiUrl}/oups`);
      } catch (err: any) {
        // Expected to catch the error from server
        const errorMessage = err.response?.data?.message ||
                            err.message ||
                            'Expected: controller used to showcase what happens when an exception is thrown';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    triggerError();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div>
      <Image
        src="/images/pets.png"
        alt="Pets"
        width={239}
        height={170}
        className="img-responsive"
      />
      <h2>Something happened...</h2>
      <p>An internal server error occurred.</p>
      <p>{error}</p>
    </div>
  );
}
