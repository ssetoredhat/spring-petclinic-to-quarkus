'use client';

export default function Footer() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12" style={{ textAlign: 'center' }}>
          <img
            src="/images/spring-logo.svg"
            alt="VMware Tanzu Logo"
            className="logo"
            onError={(e) => {
              // Fallback if image doesn't exist
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      </div>
    </div>
  );
}
