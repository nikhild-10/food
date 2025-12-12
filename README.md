# Food Delivery Route Optimization System

## Overview
This project provides a system for optimizing food delivery routes. It includes:
1.  **Single-File Prototype**: A standalone `index.html` for quick demos (no install required).
2.  **Full Stack Application**: A React frontend + Node.js backend for a robust solution.

## 1. Single-File Prototype
**Location**: `index.html`
**How to Run**:
- Simply open `index.html` in your web browser.
- No server or installation needed.
**Features**:
- Interactive Map (Leaflet)
- Add Depot and Delivery Stops
- "Optimize" button using Nearest Neighbor algorithm (client-side)

## 2. Full Stack Application
**Location**: `frontend/` and `backend/`

### Prerequisites
- Node.js installed

### Setup & Run
**Frontend**:
```bash
cd frontend
npm install
npm run dev
```
Access at `http://localhost:5173`.

**Backend** (Optional for basic routing, required for API):
```bash
cd backend
npm install
npm start
```
Runs on `http://localhost:3000`.

### Configurations
- **API Keys**: Currently using OpenStreetMap (free). To use Mapbox/Google:
    - Frontend: Edit `frontend/src/components/MapWrapper.jsx` and replace the `TileLayer` url.
    - Backend: Edit `backend/routes/optimize.js` to integrate with an external Routing API.

## Features
- **Manual Entry**: Click on map to add points.
- **CSV Upload**: Upload a `.csv` file with `lat,lng` rows to bulk add stops.
- **Optimization**: Uses a greedy Nearest Neighbor algorithm.

## CSV Format
```csv
40.7128,-74.0060
40.7300,-73.9950
...
```
