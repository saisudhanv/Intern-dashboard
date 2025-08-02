import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/intern')
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch intern data");
        }
        return res.json();
      })
      .then(setData)
      .catch(err => console.error(err));
  }, []);
  
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-cyan-500 text-center">Intern Dashboard</h1>
      {data ? (
        <div className="bg-white p-6 rounded shadow">
          <p className="mb-2 text-lg"><strong>Name:</strong> {data.name}</p>
          <p className="mb-2 text-lg"><strong>Referral Code:</strong> {data.referralCode}</p>
          <p className="mb-4 text-lg"><strong>Total Donations:</strong> ₹{data.totalDonations}</p>

          <div>
            <h2 className="text-xl font-semibold mb-2">Rewards/Unlockables</h2>
            <ul className="list-disc list-inside">
              <li>Free T-shirt after ₹1000 raised</li>
              <li>Certificate after ₹2000 raised</li>
              <li>Intern of the Week badge after ₹5000</li>
            </ul>
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
