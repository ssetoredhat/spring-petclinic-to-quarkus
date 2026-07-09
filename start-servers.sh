#!/bin/bash

# Start both backend and frontend servers for PetClinic (Quarkus + Next.js)

echo "========================================"
echo "Starting PetClinic Servers (Quarkus)"
echo "========================================"
echo ""
echo "Backend: http://localhost:8080 (Quarkus)"
echo "Frontend: http://localhost:3000 (Next.js)"
echo ""
echo "Press Ctrl+C to stop all servers"
echo "========================================"
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Function to cleanup background processes on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on Ctrl+C
trap cleanup INT TERM

# Start backend (Quarkus)
echo "Starting Quarkus backend server..."
cd "$SCRIPT_DIR/backend"
mvn quarkus:dev > /dev/null 2>&1 &
BACKEND_PID=$!
echo "Quarkus backend started (PID: $BACKEND_PID)"

# Wait a bit for backend to start
sleep 5

# Start frontend
echo "Starting frontend server..."
cd "$SCRIPT_DIR/frontend"
npm run dev > /dev/null 2>&1 &
FRONTEND_PID=$!
echo "Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "Both servers are running!"
echo "Backend: http://localhost:8080 (Quarkus dev mode, PID: $BACKEND_PID)"
echo "Frontend: http://localhost:3000 (Next.js, PID: $FRONTEND_PID)"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for processes
wait $BACKEND_PID $FRONTEND_PID
