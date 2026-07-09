#!/bin/bash

# Stop both backend and frontend servers for PetClinic (Quarkus + Next.js)

echo "========================================"
echo "Stopping PetClinic Servers"
echo "========================================"
echo ""

# Stop backend (Quarkus processes)
echo "Stopping Quarkus backend (Java processes)..."
JAVA_PIDS=$(ps aux | grep '[q]uarkus:dev' | awk '{print $2}')
if [ -z "$JAVA_PIDS" ]; then
    echo "No Quarkus backend processes found"
else
    echo "$JAVA_PIDS" | xargs kill 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "Quarkus backend stopped successfully (PIDs: $JAVA_PIDS)"
    else
        echo "Failed to stop some Quarkus backend processes"
    fi
fi

echo ""

# Stop frontend (Next.js processes)
echo "Stopping Next.js frontend (Node.js processes)..."
NODE_PIDS=$(ps aux | grep '[n]pm run dev\|[n]ext dev' | awk '{print $2}')
if [ -z "$NODE_PIDS" ]; then
    echo "No Next.js frontend processes found"
else
    echo "$NODE_PIDS" | xargs kill 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "Next.js frontend stopped successfully (PIDs: $NODE_PIDS)"
    else
        echo "Failed to stop some Next.js frontend processes"
    fi
fi

echo ""
echo "========================================"
echo "All servers stopped"
echo "========================================"
