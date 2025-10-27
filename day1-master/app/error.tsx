"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
  <div className="flex flex-col justify-center items-center h-screen text-center">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-gray-600 mb-6 text-lg">
        Oops! This Page Could Not Be Found.
      </p>
      
    </div>
  );
}
