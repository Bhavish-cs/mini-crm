#!/bin/bash

echo "================================"
echo "    Mini CRM - Starting..."
echo "================================"
echo ""

echo "[1/2] Starting Backend Server..."
cd backend
npm run dev &
BACKEND_PID=$!

echo "[2/2] Starting Frontend App..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "================================"
echo "  Both servers are running!"
echo "================================"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

wait
