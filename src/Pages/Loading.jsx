import React from "react";

const Loading = () => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-indigo-500 border-dashed rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-indigo-700 font-bold text-xl">Loading</span>
        </div>
      </div>
      <p className="mt-6 text-gray-700 text-lg animate-pulse">Please wait while we prepare your experience...</p>
    </div>
  );
};

export default Loading;
