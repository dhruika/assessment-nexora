<<<<<<< HEAD
NexoMart Application
 Overview

The NexoMart Application is a modern e-commerce web app built to provide a seamless shopping experience. It allows users to browse products, add them to the cart, and view a real-time order summary. The project is structured with a frontend built using React and TypeScript, and a backend using Node.js and Express for serving images and data.

 ->>Tech Stack

Frontend:

React

TypeScript

Vite

Tailwind CSS

ShadCN UI

Backend:

Node.js

Express

->> Features

~Responsive and minimal UI

~Product listing and dynamic cart functionality

~Real-time cart total and item management

~Receipt modal for order summary

~Image serving through Express backend

***** Project Structure *******
assessment-Nexora/
│
├── backend/           # Node.js + Express backend
│   ├── public/images  # Product images
│   └── server.js
│
├── src/               # React frontend
│   ├── assets/        # Frontend images
│   ├── components/    # Reusable UI components
│   ├── pages/         # Page-level components
│   └── services/      # API integration files
│
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md

*** Getting Started ***
1. Clone the Repository
git clone https://github.com/dhruika/assessment-nexora.git
cd assessment-nexora

2. Install Dependencies
npm install

3. Run Backend Server
cd backend
npm install
node server.js

4. Run Frontend

In a new terminal:

npm run dev


The app will start on:
Frontend: http://localhost:8080

Backend: http://localhost:5000

Submission Notes

This project was developed as part of an assessment for Nexora to demonstrate skills in React, Node.js, and modern frontend architecture.

 Author

Dhruvika
BBA (Computer Applications) — 3rd Year
Frontend & MERN Developer
