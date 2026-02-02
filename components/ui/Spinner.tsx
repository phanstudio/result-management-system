
import React from 'react';

const Spinner: React.FC<{ size?: number }> = ({ size = 8 }) => {
  return (
    <div className="flex justify-center items-center">
      <div className={`animate-spin rounded-full h-${size} w-${size} border-b-2 border-indigo-500`}></div>
    </div>
  );
};

export default Spinner;
