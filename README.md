⚙️ SETUP INSTRUCTIONS — INTERN PORTAL (MERN)
🔧 Prerequisites
Make sure the following tools are installed:

✅ Node.js (v16 or higher): https://nodejs.org

✅ npm (comes with Node)

✅ Git (optional, for repo management)

🗂 Folder Structure Summary
bash
Copy
Edit
intern-portal/
├── backend/         # Node.js + Express API
└── frontend/        # React + Tailwind CSS UI

⬇️ STEP-BY-STEP SETUP
📁 1. Clone or Create Folder

If from GitHub:
git clone <your-repo-url>
cd intern-portal

🖥️ 2. Backend Setup (/backend)
cd backend
npm install

📄 Create .env file (optional)
If needed later for DB or port configs:

PORT=5000

Start the backend server:
npm start

You should see:
Server running on port 5000

Check this in your browser or Postman:
http://localhost:5000/api/intern

🌐 3. Frontend Setup (/frontend)
cd ../frontend
npm install

📦 Setup Tailwind CSS (already configured if using given code)
If you created from scratch:
npx tailwindcss init -p

Ensure tailwind.config.js and src/index.css include:
// tailwind.config.js
content: ["./src/**/*.{js,jsx,ts,tsx}"];

/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

🚀 4. Start the Frontend
npm start
You’ll see the React app on:
http://localhost:3000
Initially shows: Login/Signup
<img width="1920" height="1080" alt="Screenshot (330)" src="https://github.com/user-attachments/assets/e6b9f266-7d27-4b86-a8b6-6115d2370331" />



On clicking “Continue”: shows Intern Dashboard with data from backend
<img width="1920" height="1080" alt="Screenshot (331)" src="https://github.com/user-attachments/assets/add27934-e211-4dae-a806-bf6e58c20b95" />




🔁 BONUS: Use Proxy to Avoid CORS (Optional)
In /frontend/package.json, add:
"proxy": "http://localhost:5000"
Then you can use relative paths like /api/intern instead of full URLs.

🧪 Test API Integration
When Dashboard loads, it fetches:
GET http://localhost:5000/api/intern

And displays:
{
  "name": "Sudhanv",
  "referralCode": "sudhanv2025",
  "totalDonations": 2400
}
