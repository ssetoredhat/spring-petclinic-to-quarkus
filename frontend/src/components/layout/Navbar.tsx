'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';
import { FaHome, FaSearch, FaThList, FaExclamationTriangle } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" className="navbar-dark">
      <Container fluid>
        <BSNavbar.Brand as={Link} href="/">
          <span className="navbar-brand-logo"></span>
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="main-navbar" />
        <BSNavbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              href="/"
              active={isActive('/')}
              className={isActive('/') ? 'active' : ''}
            >
              <FaHome className="me-1" />
              Home
            </Nav.Link>
            <Nav.Link
              as={Link}
              href="/owners"
              active={isActive('/owners')}
              className={isActive('/owners') ? 'active' : ''}
            >
              <FaSearch className="me-1" />
              Find Owners
            </Nav.Link>
            <Nav.Link
              as={Link}
              href="/vets.html"
              active={isActive('/vets.html')}
              className={isActive('/vets.html') ? 'active' : ''}
            >
              <FaThList className="me-1" />
              Veterinarians
            </Nav.Link>
            <Nav.Link
              as={Link}
              href="/oups"
              active={isActive('/oups')}
              className={isActive('/oups') ? 'active' : ''}
            >
              <FaExclamationTriangle className="me-1" />
              Error
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}
