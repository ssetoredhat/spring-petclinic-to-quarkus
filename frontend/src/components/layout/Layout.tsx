import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <div className="container xd-container">
          {children}
          <br />
          <br />
          <Footer />
        </div>
      </div>
    </>
  );
}
