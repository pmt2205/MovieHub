import React from 'react'

const ProgressBar = ({ loading }) => {
  return (
    loading && (
      <div className="fixed top-0 left-0 w-full h-1 z-[9999] bg-red-500">
        <div className="bg-red-500 h-1 animate-progress"></div>
      </div>
    )
  );
};

export default ProgressBar;