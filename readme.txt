========================================================================
             SpiceRoute - React & Node.js Food Delivery Application
========================================================================

SpiceRoute is a high-performance, single-page food delivery web application.
It consists of two main parts:
1. FRONTEND: Built using React 19, Tailwind CSS v3, and bundled with Parcel.
2. BACKEND: Built using Node.js, Express, and CORS, serving local restaurant APIs.

------------------------------------------------------------------------
PROJECT DIRECTORY STRUCTURE:
------------------------------------------------------------------------
/REACT/
│
├── backend/                       <-- Backend Server Directory
│   ├── data/
│   │   └── restaurants.json       <-- Mock Database (8 Restaurants with menus)
│   ├── package.json               <-- Backend dependencies config
│   └── server.js                  <-- Express API Server
│
├── frontend/                      <-- Frontend UI Client Directory
│   ├── src/                       <-- Frontend React Code
│   │   ├── components/            <-- Reusable UI components
│   │   │   ├── About.js           <-- About Developer & Project
│   │   │   ├── Cart.js            <-- Checkout & Receipt invoice page
│   │   │   ├── Header.js          <-- Header with dynamic cart badge & status
│   │   │   ├── Home.js            <-- Restaurant grid, search & filters
│   │   │   ├── RestaurantCard.js  <-- Restaurant info card UI
│   │   │   ├── RestaurantMenu.js  <-- Restaurant menu list with add items
│   │   │   └── Shimmer.js         <-- Skeleton screen loader
│   │   │
│   │   ├── utils/                 <-- Utilities & Hooks
│   │   │   ├── cartContext.js     <-- Cart global state (Context API)
│   │   │   └── useOnlineStatus.js <-- Real-time online/offline hook
│   │   │
│   │   └── App.js                 <-- Main Routing & App Root
│   │
│   ├── index.html                 <-- HTML entry point
│   ├── index.css                  <-- Global Tailwind directives
│   ├── tailwind.config.js         <-- Tailwind configuration
│   ├── .postcssrc                 <-- PostCSS config for Tailwind
│   └── package.json               <-- Frontend dependencies config
│
├── .gitignore                     <-- Ignored files list for Git
├── readme.txt                     <-- This readme file
└── help.txt                       <-- Troubleshooting & Commands instructions
========================================================================
