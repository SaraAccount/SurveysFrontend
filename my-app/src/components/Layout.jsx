import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';

const Layout = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      {/* Outlet displays the content of the child routes */}
      <main className="container" style={{ flex: 1, width: '100%' }}>
        <Outlet />
      </main>

     <Footer/>
  
    </div>
  );
};

export default Layout;