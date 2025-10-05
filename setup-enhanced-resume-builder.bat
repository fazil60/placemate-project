@echo off
setlocal enabledelayedexpansion

echo 🎯 PLACEMATE AI Resume Builder - Enhanced Setup Script (Windows)
echo ==============================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Frontend Setup
echo.
echo 📦 Installing Frontend Dependencies...
echo ======================================

REM Install core React dependencies
call npm install

REM Install new packages for enhanced features
echo Installing enhanced feature packages...
call npm install html2pdf.js docx file-saver react-firebase-hooks

REM Install development dependencies
call npm install --save-dev @testing-library/react @testing-library/jest-dom

echo ✅ Frontend dependencies installed

REM Backend Setup
echo.
echo 🐍 Setting up Python Backend...
echo ===============================

REM Create virtual environment for backend
if not exist "backend\venv" (
    echo Creating Python virtual environment...
    cd backend
    python -m venv venv
    cd ..
)

REM Activate virtual environment and install dependencies
echo Installing Python dependencies...
call backend\venv\Scripts\activate.bat

REM Install AI/ML dependencies
call pip install --upgrade pip
call pip install -r backend\requirements.txt

REM Download spaCy English model
echo Downloading spaCy English model...
call python -m spacy download en_core_web_sm

echo ✅ Backend dependencies installed

REM Create environment files
echo.
echo ⚙️ Setting up Configuration...
echo =============================

REM Frontend environment
if not exist ".env" (
    echo Creating frontend .env file...
    (
        echo # AI Resume Builder Configuration
        echo REACT_APP_AI_RESUME_BASE=http://localhost:8001
        echo REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
        echo REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
        echo REACT_APP_FIREBASE_PROJECT_ID=your_project_id
        echo REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
        echo REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
        echo REACT_APP_FIREBASE_APP_ID=your_app_id
    ) > .env
)

REM Backend environment
if not exist "backend\.env" (
    echo Creating backend .env file...
    (
        echo # AI Backend Configuration
        echo CORS_ORIGINS=["http://localhost:3000", "http://localhost:3001"]
        echo MODEL_CACHE_DIR=./models_cache
        echo KAGGLE_USERNAME=your_kaggle_username
        echo KAGGLE_KEY=your_kaggle_key
    ) > backend\.env
)

echo ✅ Configuration files created

REM Create startup scripts
echo.
echo 📜 Creating Startup Scripts...
echo =============================

REM Frontend startup script
(
    echo @echo off
    echo echo 🚀 Starting PLACEMATE Frontend...
    echo call npm start
) > start-frontend.bat

REM Backend startup script
(
    echo @echo off
    echo echo 🤖 Starting AI Resume Backend...
    echo cd backend
    echo call venv\Scripts\activate.bat
    echo call uvicorn ai_resume_backend:app --reload --port 8001 --host 0.0.0.0
) > start-backend.bat

REM Development startup script (both frontend and backend)
(
    echo @echo off
    echo echo 🔥 Starting Full Development Environment...
    echo echo Frontend: http://localhost:3000
    echo echo Backend API: http://localhost:8001
    echo echo API Docs: http://localhost:8001/docs
    echo echo.
    echo echo Starting backend...
    echo start /b cmd /c start-backend.bat
    echo timeout /t 5 /nobreak ^>nul
    echo echo Starting frontend...
    echo call start-frontend.bat
) > start-dev.bat

echo ✅ Startup scripts created

REM Create test data
echo.
echo 📊 Setting up Test Data...
echo =========================

if not exist "backend\test_data" mkdir backend\test_data

REM Sample resume data
(
    echo {
    echo   "firstName": "John",
    echo   "lastName": "Doe",
    echo   "email": "john.doe@email.com",
    echo   "phone": "+1 (555) 123-4567",
    echo   "skills": ["Python", "JavaScript", "React", "Machine Learning", "Docker"],
    echo   "experience": [
    echo     {
    echo       "company": "Tech Corp",
    echo       "role": "Software Engineer",
    echo       "duration": "2021-Present",
    echo       "bullets": "Developed scalable web applications using React and Node.js"
    echo     }
    echo   ],
    echo   "education": [
    echo     {
    echo       "degree": "Bachelor of Science in Computer Science",
    echo       "institution": "University of Technology",
    echo       "year": "2021"
    echo     }
    echo   ]
    echo }
) > backend\test_data\sample_resume.json

echo ✅ Test data created

echo.
echo 🎉 Setup Complete!
echo ==================
echo.
echo 📋 Next Steps:
echo 1. Update Firebase configuration in .env file
echo 2. Add your Kaggle credentials to backend\.env (optional)
echo 3. Start the development environment:
echo.
echo    # Start both frontend and backend:
echo    start-dev.bat
echo.
echo    # Or start them separately:
echo    start-backend.bat    # Backend API
echo    start-frontend.bat   # React frontend
echo.
echo 🔗 Access Points:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:8001
echo    API Documentation: http://localhost:8001/docs
echo.
echo 📚 Features Available:
echo    ✅ Modern UI with photo upload
echo    ✅ Resume upload ^& parsing
echo    ✅ AI-powered analysis (BERT, spaCy, TF-IDF, Word2Vec)
echo    ✅ Professional PDF/DOCX export
echo    ✅ Save ^& manage resumes
echo    ✅ ATS optimization
echo.
echo 🎯 Happy Resume Building!
echo.
pause