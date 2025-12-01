import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from '../pages/NavBar';
import Footer from '../components/Footer';

function MainLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navbar */}
      <header style={{ flexShrink: 0, zIndex: 1000 }}>
        <NavBar />
      </header>
      
      {/* Main Content Area */}
      <main style={{ flex: '1 0 auto', position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer style={{ flexShrink: 0, marginTop: 'auto' }}>
        <Footer />
      </footer>
    </div>
  );
}

export default MainLayout;
