#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting E-Commerce Application (Next.js + FastAPI)${NC}\n"

# Check if processes are already running
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠️  Port 3000 is already in use${NC}"
fi

if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠️  Port 8000 is already in use${NC}"
fi

# Start FastAPI backend in background
echo -e "${GREEN}📦 Starting FastAPI backend...${NC}"
cd ecom-fastapi-backend

# Check if venv exists, if not create it
if [ ! -d "venv" ]; then
    echo -e "${YELLOW}Creating Python virtual environment...${NC}"
    python3 -m venv venv
fi

# Activate venv and install/start
source venv/bin/activate
pip install -q -r requirements.txt 2>/dev/null

# Start backend in background
python main.py > ../backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✓ FastAPI running (PID: $BACKEND_PID)${NC}"
echo -e "  📍 Backend: http://localhost:8000"
echo -e "  📚 API Docs: http://localhost:8000/docs\n"

cd ..

# Start Next.js frontend
echo -e "${GREEN}🌐 Starting Next.js frontend...${NC}"
echo -e "  📍 Frontend: http://localhost:3000\n"

npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID 2>/dev/null; echo -e '\n${GREEN}Stopped servers${NC}'" EXIT
