import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarAdmin, HeaderAdmin, Footer } from '../../components';

const DefaultLayoutAdmin = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // REPLACE ONLY THIS useEffect BLOCK
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && window.location.pathname !== '/admin/login') {
      navigate('/admin/login');
    }
  }, [navigate]);

  // REMOVE the "if (!isReady)" block entirely. 
  // It is unnecessary and is likely causing your screen to go blank.

  return (
    <div className='dark:bg-boxdark-2 dark:text-bodydark'>
      <div className='flex h-screen overflow-hidden'>
        <SidebarAdmin sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <div className='relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden'>
          <HeaderAdmin sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          
          <main>
            <div className='mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10'>
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default DefaultLayoutAdmin;