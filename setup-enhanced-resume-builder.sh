#!/bin/bash

# 🚀 PLACEMATE AI Resume Builder - Enhanced Setup Script
# This script sets up the enhanced AI-powered resume builder with all dependencies

echo "🎯 Setting up PLACEMATE AI Resume Builder with Enhanced Features..."
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Frontend Setup
echo ""
echo "📦 Installing Frontend Dependencies..."
echo "======================================"

# Install core React dependencies
npm install

# Install new packages for enhanced features
echo "Installing enhanced feature packages..."
npm install html2pdf.js docx file-saver react-firebase-hooks

# Install development dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom

echo "✅ Frontend dependencies installed"

# Backend Setup
echo ""
echo "🐍 Setting up Python Backend..."
echo "==============================="

# Create virtual environment for backend
if [ ! -d "backend/venv" ]; then
    echo "Creating Python virtual environment..."
    cd backend
    python3 -m venv venv
    cd ..
fi

# Activate virtual environment and install dependencies
echo "Installing Python dependencies..."
source backend/venv/bin/activate

# Install AI/ML dependencies
pip install --upgrade pip
pip install -r backend/requirements.txt

# Download spaCy English model
echo "Downloading spaCy English model..."
python -m spacy download en_core_web_sm

echo "✅ Backend dependencies installed"

# Create environment files
echo ""
echo "⚙️ Setting up Configuration..."
echo "============================="

# Frontend environment
if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cat > .env << EOL
# AI Resume Builder Configuration
REACT_APP_AI_RESUME_BASE=http://localhost:8001
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
EOL
fi

# Backend environment
if [ ! -f "backend/.env" ]; then
    echo "Creating backend .env file..."
    cat > backend/.env << EOL
# AI Backend Configuration
CORS_ORIGINS=["http://localhost:3000", "http://localhost:3001"]
MODEL_CACHE_DIR=./models_cache
KAGGLE_USERNAME=your_kaggle_username
KAGGLE_KEY=your_kaggle_key
EOL
fi

echo "✅ Configuration files created"

# Create startup scripts
echo ""
echo "📜 Creating Startup Scripts..."
echo "============================="

# Frontend startup script
cat > start-frontend.sh << 'EOL'
#!/bin/bash
echo "🚀 Starting PLACEMATE Frontend..."
npm start
EOL

# Backend startup script
cat > start-backend.sh << 'EOL'
#!/bin/bash
echo "🤖 Starting AI Resume Backend..."
cd backend
source venv/bin/activate
uvicorn ai_resume_backend:app --reload --port 8001 --host 0.0.0.0
EOL

# Make scripts executable
chmod +x start-frontend.sh
chmod +x start-backend.sh

# Development startup script (both frontend and backend)
cat > start-dev.sh << 'EOL'
#!/bin/bash
echo "🔥 Starting Full Development Environment..."
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8001"
echo "API Docs: http://localhost:8001/docs"

# Start backend in background
./start-backend.sh &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
./start-frontend.sh

# When frontend stops, kill backend
kill $BACKEND_PID
EOL

chmod +x start-dev.sh

echo "✅ Startup scripts created"

# Create Docker files for easy deployment
echo ""
echo "🐳 Creating Docker Configuration..."
echo "=================================="

# Dockerfile for backend
cat > backend/Dockerfile << 'EOL'
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Download spaCy model
RUN python -m spacy download en_core_web_sm

# Copy application code
COPY . .

# Expose port
EXPOSE 8001

# Start application
CMD ["uvicorn", "ai_resume_backend:app", "--host", "0.0.0.0", "--port", "8001"]
EOL

# Docker compose for full stack
cat > docker-compose.yml << 'EOL'
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8001:8001"
    environment:
      - CORS_ORIGINS=["http://localhost:3000"]
    volumes:
      - ./backend:/app
      - ./backend/models_cache:/app/models_cache

  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - REACT_APP_AI_RESUME_BASE=http://localhost:8001
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - backend
EOL

echo "✅ Docker configuration created"

# Create test data
echo ""
echo "📊 Setting up Test Data..."
echo "========================="

mkdir -p backend/test_data

# Sample resume data
cat > backend/test_data/sample_resume.json << 'EOL'
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com",
  "phone": "+1 (555) 123-4567",
  "skills": ["Python", "JavaScript", "React", "Machine Learning", "Docker"],
  "experience": [
    {
      "company": "Tech Corp",
      "role": "Software Engineer",
      "duration": "2021-Present",
      "bullets": "Developed scalable web applications using React and Node.js"
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Science in Computer Science",
      "institution": "University of Technology",
      "year": "2021"
    }
  ]
}
EOL

echo "✅ Test data created"

echo ""
echo "🎉 Setup Complete!"
echo "=================="
echo ""
echo "📋 Next Steps:"
echo "1. Update Firebase configuration in .env file"
echo "2. Add your Kaggle credentials to backend/.env (optional)"
echo "3. Start the development environment:"
echo ""
echo "   # Start both frontend and backend:"
echo "   ./start-dev.sh"
echo ""
echo "   # Or start them separately:"
echo "   ./start-backend.sh    # Backend API"
echo "   ./start-frontend.sh   # React frontend"
echo ""
echo "🔗 Access Points:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8001"
echo "   API Documentation: http://localhost:8001/docs"
echo ""
echo "📚 Features Available:"
echo "   ✅ Modern UI with photo upload"
echo "   ✅ Resume upload & parsing"
echo "   ✅ AI-powered analysis (BERT, spaCy, TF-IDF, Word2Vec)"
echo "   ✅ Professional PDF/DOCX export"
echo "   ✅ Save & manage resumes"
echo "   ✅ ATS optimization"
echo ""
echo "🎯 Happy Resume Building!"