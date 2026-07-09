#!/bin/bash

# Stop both backend and frontend servers for Spring PetClinic

echo "========================================"
echo "Stopping Spring PetClinic Servers"
echo "========================================"
echo ""

# Stop backend (Java processes with spring-boot)
echo "Stopping backend (Java processes)..."
JAVA_PIDS=$(ps aux | grep '[s]pring-boot:run' | awk '{print $2}')
if [ -z "$JAVA_PIDS" ]; then
    echo "No backend processes found"
else
    echo "$JAVA_PIDS" | xargs kill 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "Backend stopped successfully (PIDs: $JAVA_PIDS)"
    else
        echo "Failed to stop some backend processes"
    fi
fi

echo ""

# Stop frontend (Node.js processes with npm/next)
echo "Stopping frontend (Node.js processes)..."
NODE_PIDS=$(ps aux | grep '[n]pm run dev\|[n]ext dev' | awk '{print $2}')
if [ -z "$NODE_PIDS" ]; then
    echo "No frontend processes found"
else
    echo "$NODE_PIDS" | xargs kill 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "Frontend stopped successfully (PIDs: $NODE_PIDS)"
    else
        echo "Failed to stop some frontend processes"
    fi
fi

echo ""
echo "========================================"
echo "All servers stopped"
echo "========================================"
