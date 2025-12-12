🍽️ Restaurant Reservation System

A full-stack restaurant reservation management system built with HTML, CSS, Bootstrap, JavaScript, Node.js, Express, and MongoDB Atlas.
This project allows users to submit reservation requests through a frontend web interface, with all data securely stored in MongoDB.
The backend API is fully deployed and hosted on Render.

🚀 Live Demo

Frontend:
🔗 https://restaurant-reservation-frontend-5o91.onrender.com

Backend API:
🔗 https://restaurant-reservation-backend-fxfp.onrender.com

📌 Features

Frontend -

1)User-friendly reservation form

2)Responsive UI built using Bootstrap

3)Sends reservation details to backend API

4)Displays success/error alerts based on server response

Backend -

1)REST API built using Node.js + Express

2)MongoDB Atlas database integration

3)Input validation and error handling

4)CORS enabled for secure frontend-backend interaction

5)Automatically deployed using Render Web Services

🛠️ Tech Stack

Frontend : HTML5,CSS3,Bootstrap 5,Vanilla JavaScript

Backend : Node.js,Express.js,Mongoose (MongoDB ORM),Dotenv

Database : MongoDB Atlas (Cloud database)

Deployment : Render (Static Site + Web Service)

📂 Project Structure

root/

 │── public/
 
 │     ├── index.html
 
 │     ├── index.css
 
 │     └── img/
 
 │
 
 │── server.js
 
 │── package.json
 
 │── package-lock.json
 
 │── .gitignore

🔧 Installation (Run Locally)

1️⃣ Clone the Repository

git clone https://github.com/nam1322/restaurant-reservation-backend.git

cd restaurant-reservation-backend

2️⃣ Install Dependencies

npm install

3️⃣ Set Up Environment Variables

Create a .env file:

MONGODB_URI=your_mongodb_connection_string

PORT=10000

4️⃣ Run the Server

node server.js

Server will run at: http://localhost:10000

📝 API Endpoints

Create Reservation

POST /api/reservations

Request Body:

{
  "name": "ABC XYZ",
  "phone": "9876543210"
}

Success Response:

{
  "message": "Reservation saved successfully"
}

☁️ Deployment on Render

Backend -

1)Render Web Service

2)Build Command: npm install

3)Start Command: node server.js

4)Environment variables set in Render dashboard

Frontend -

1)Render Static Site

2)Root directory → public/

3)Build Command → (empty)

4)Publish directory → public

✏️ Reservation Form

Users submit their name and phone number.

<img width="580" height="528" alt="image" src="https://github.com/user-attachments/assets/9eac1884-9549-4f06-8e63-e6badbfd0459" />

📊 MongoDB Atlas

All reservations are stored with timestamps.
<img width="1089" height="630" alt="image" src="https://github.com/user-attachments/assets/6af067e6-e294-4bc0-af60-0586d48e57fb" />

