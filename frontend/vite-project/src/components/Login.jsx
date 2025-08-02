import React from 'react';

export default function Login({ setLoggedIn }) {
  const handleLogin = () => {
    // simulate successful login
    setLoggedIn(true);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Login / Signup</h2>
        <input type="text" placeholder="Email" className="w-full p-2 mb-4 border rounded" />
        <input type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded" />
        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
