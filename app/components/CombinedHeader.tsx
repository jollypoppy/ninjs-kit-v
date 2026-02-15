'use client';

import MobileHeader from './MobileHeader';
import DesktopHeader from './DesktopHeader';
import Sidebar from './Sidebar';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '../lib/hooks';

const CombinedHeader = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [pageWidth, setPageWidth] = useState<number>(0);

  const dispatch = useAppDispatch();

  useEffect(() => {
    setPageWidth(window.innerWidth);

    const handleResize = () => setPageWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {pageWidth < 760 ? (
        <MobileHeader setIsSidebarOpen={setIsSidebarOpen} />
      ) : (
        <DesktopHeader />
      )}

      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
    </>
  );
};

export default CombinedHeader;
