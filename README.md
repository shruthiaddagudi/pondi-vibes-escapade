# Pondi Vibes Escapade

Welcome to **Pondi Vibes Escapade**! This project is a full-stack web application showcasing the beauty, culture, and experiences of Pondicherry (Puducherry).

## Project Overview

This repository contains both the frontend and backend of the application:
- **Frontend**: A modern, responsive user interface to explore different places to visit, foods to try, and things to do in Pondy. Also includes user authentication UI.
- **Backend**: A REST API built with Express and MongoDB to handle user registration, logins, and any app data.

## Technologies Used

**Frontend**
- React (with TypeScript)
- Vite (Build Tool)
- Tailwind CSS
- shadcn/ui components

**Backend**
- Node.js & Express
- MongoDB (via Mongoose)
- JWT (JSON Web Tokens) for authentication
- bcryptjs for password hashing

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine. You will also need a MongoDB database (you can use MongoDB Atlas for a free cloud cluster).

### 1. Running the Backend

1. Navigate to the backend directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up your environment variables:
   Create a `.env` file inside the `backend` folder and add your specific configurations:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the backend development server:
   ```sh
   npx nodemon server.js
   # or
   node server.js
   ```
   The backend should now be running on `http://localhost:5000`.

### 2. Running the Frontend

1. Open a new terminal and make sure you are in the project root:
   ```sh
   cd pondi-vibes-escapade-main
   ```
2. Install frontend dependencies:
   ```sh
   npm install
   ```
3. Start the Vite development server:
   ```sh
   npm run dev
   ```
4. Access the frontend locally by navigating to `http://localhost:8080` (or whichever port Vite assigns) in your web browser.

## Contributing

1. Fork the repo and create a new branch (`git checkout -b feature/your-feature`)
2. Commit your changes (`git commit -am 'Add some feature'`)
3. Push the branch to the remote repo (`git push origin feature/your-feature`)
4. Create a Pull Request!
