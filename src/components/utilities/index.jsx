import React from 'react';
import { Outlet } from 'react-router-dom';

const Utilities = () => {
  return (
    <div className="px-4 py-10 max-w-7xl mx-auto">
      {/* This is where the nested routes will render */}
      <Outlet />
    </div>
  );
};

export default Utilities;
