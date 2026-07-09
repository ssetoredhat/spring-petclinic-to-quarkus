'use client';

import Image from 'next/image';

export default function Home() {
  return (
    <div className="text-center">
      <h2 className="mb-4">Welcome</h2>
      <div className="row">
        <div className="col-12">
          <Image
            src="/images/pets.png"
            alt="Pets"
            width={239}
            height={170}
            className="img-responsive"
            priority
            onError={(e) => {
              // Fallback styling if image doesn't exist
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Fallback message if image is not available */}
          <noscript>
            <div className="alert alert-info mt-4">
              <h3>Spring PetClinic</h3>
              <p>A Spring Framework demonstration application</p>
            </div>
          </noscript>
        </div>
      </div>
    </div>
  );
}
