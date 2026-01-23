# 🌾 HackVision RR 2026 - Agricultural AI Platform

A comprehensive agricultural platform featuring an intelligent avatar chatbot that provides real-time assistance for crop recommendations, government scheme advisory, and plant disease detection. Built with modern web technologies and AI-powered services.

## 🎯 Features

### 🤖 Avatar Chatbot
- **3D Interactive Avatar**: Immersive 3D avatar built with React Three Fiber
- **Voice Interaction**: Natural voice conversations powered by ElevenLabs
- **AI-Powered Responses**: Intelligent responses using Groq AI
- **Multi-language Support**: Chat in multiple languages with automatic translation
- **Real-time Lip Sync**: Synchronized lip movements with speech

### 🌱 Crop Recommendation
- **Smart Crop Prediction**: AI-powered crop recommendations based on:
  - Soil type and pH levels
  - Seasonal conditions
  - Water availability
  - Farm size and experience level
  - Real-time soil data integration from data.gov.in
- **Personalized Suggestions**: Tailored recommendations for optimal yield

### 🏛️ Scheme Advisory
- **Government Schemes Database**: Comprehensive information about agricultural schemes
- **Filtered Search**: Find schemes by category, state, and eligibility
- **Detailed Information**: Get complete details about each scheme
- **Bookmarking**: Save favorite schemes for quick access

### 🔬 Disease Detection
- **Image Analysis**: Upload plant images for AI-powered disease detection
- **Crop-Specific Detection**: Specialized detection for different crop types
- **Treatment Recommendations**: Get detailed treatment and prevention advice
- **Common Diseases Database**: Access information about prevalent diseases

### 📊 Additional Features
- **Weather Forecasting**: Real-time weather data and forecasts
- **Market Prices**: Live market prices for agricultural products
- **Market Locator**: Find nearby agricultural markets
- **Inventory Management**: Track your agricultural inventory
- **Dashboard Analytics**: Comprehensive farming insights
- **Authentication System**: Secure phone-based OTP authentication

## 🏗️ Architecture

The project follows a modular architecture with three main components:

```
HackVision_RR_2026/
├── frontend/          # React + Vite frontend with 3D avatar
├── backend/           # FastAPI Python backend
└── chatBot/           # Node.js chatbot service with voice
```

### Frontend (`frontend/`)
- **Framework**: React 18 with Vite
- **3D Graphics**: React Three Fiber, Three.js
- **UI Library**: Tailwind CSS
- **State Management**: React Hooks
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### Backend (`backend/`)
- **Framework**: FastAPI (Python)
- **Database**: MongoDB with Motor (async driver)
- **Authentication**: JWT with phone OTP
- **AI Services**: Google Generative AI
- **Image Processing**: Pillow
- **API Documentation**: Auto-generated Swagger/OpenAPI docs

### Chatbot Service (`chatBot/`)
- **Runtime**: Node.js with Express
- **AI Provider**: Groq SDK
- **Voice Synthesis**: ElevenLabs
- **CORS**: Enabled for cross-origin requests

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (3.11 or higher)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd HackVision_RR_2026
```

#### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
# Create a .env file with:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
# GOOGLE_API_KEY=your_google_api_key
# HOST=0.0.0.0
# PORT=8000
# DEBUG=True

# Initialize database
python initialize_database.py

# Start the backend server
python main.py
# Or use uvicorn directly:
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

#### 3. Chatbot Service Setup

```bash
cd chatBot

# Install dependencies
npm install

# Set up environment variables
# Create a .env file with:
# GROQ_API_KEY=your_groq_api_key
# ELEVEN_LABS_API_KEY=your_elevenlabs_api_key

# Start the chatbot service
npm start
# Or for development with auto-reload:
npm run dev
```

The chatbot service will run on `http://localhost:8080`

#### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables (if needed)
# Create a .env file with API endpoints:
# VITE_API_URL=http://localhost:8000
# VITE_CHATBOT_URL=http://localhost:8080

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
HackVision_RR_2026/
├── backend/
│   ├── api/                    # API route handlers
│   │   ├── auth.py             # Authentication endpoints
│   │   ├── chatbot.py         # Chatbot API
│   │   ├── crop_prediction.py # Crop recommendation
│   │   ├── disease_detection.py # Disease detection
│   │   ├── schemes.py         # Government schemes
│   │   └── ...                # Other API modules
│   ├── services/              # Business logic services
│   ├── models/                # Data models
│   ├── database/              # Database setup and utilities
│   ├── utils/                 # Utility functions
│   ├── main.py               # FastAPI application entry point
│   └── requirements.txt      # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── chatbot/      # Chatbot avatar components
│   │   │   ├── ui/           # Reusable UI components
│   │   │   └── ...           # Feature components
│   │   ├── services/         # API service layer
│   │   ├── hooks/            # Custom React hooks
│   │   └── utils/            # Utility functions
│   ├── public/               # Static assets
│   │   ├── models/          # 3D model files
│   │   └── animations/      # Animation files
│   └── package.json         # Node dependencies
│
└── chatBot/
    ├── index.js             # Express server
    ├── audios/              # Generated audio files
    └── package.json         # Node dependencies
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/agricultural_db
JWT_SECRET=your-secret-key-here
GOOGLE_API_KEY=your-google-api-key
HOST=0.0.0.0
PORT=8000
DEBUG=True
ENVIRONMENT=development
```

#### Chatbot Service (.env)
```env
GROQ_API_KEY=your-groq-api-key
ELEVEN_LABS_API_KEY=your-elevenlabs-api-key
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
VITE_CHATBOT_URL=http://localhost:8080
```

## 🎮 Usage

### Starting All Services

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd backend && python main.py`
3. **Start Chatbot Service**: `cd chatBot && npm start`
4. **Start Frontend**: `cd frontend && npm run dev`

### Using the Avatar Chatbot

1. Navigate to the chatbot interface in the frontend
2. The 3D avatar will appear and be ready for interaction
3. Type your question or use voice input
4. Ask about:
   - **Crop recommendations**: "What crops should I grow in Kerala during monsoon?"
   - **Government schemes**: "What agricultural schemes are available for small farmers?"
   - **Disease detection**: Upload an image of a diseased plant
   - **General farming advice**: Any agricultural queries

### API Endpoints

#### Chatbot
- `POST /api/chat` - Send a message to the chatbot
- `GET /api/chatbot/context` - Get chatbot context

#### Crop Prediction
- `POST /api/crop-prediction/predict` - Get crop recommendations
- `GET /api/crop-prediction/crops` - List available crops

#### Disease Detection
- `POST /api/disease-detection/analyze` - Analyze plant image
- `GET /api/disease-detection/diseases/{crop_type}` - Get common diseases

#### Schemes
- `GET /api/schemes` - Get all schemes (with filters)
- `GET /api/schemes/{scheme_id}` - Get scheme details

## 🛠️ Technologies Used

### Frontend
- React 18
- Vite
- React Three Fiber
- Three.js
- Tailwind CSS
- Axios
- React Router DOM
- Framer Motion

### Backend
- FastAPI
- Python 3.11+
- MongoDB
- Motor (async MongoDB driver)
- Pydantic
- Google Generative AI
- Pillow
- Uvicorn

### Chatbot
- Node.js
- Express
- Groq SDK
- ElevenLabs API

## 📝 API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of HackVision RR 2026. Please refer to the license file for details.

## 👥 Authors

- HackVision RR 2026 Team

## 🙏 Acknowledgments

- Google Generative AI for AI capabilities
- Groq for fast AI inference
- ElevenLabs for voice synthesis
- React Three Fiber community
- FastAPI community

## 📞 Support

For issues, questions, or contributions, please open an issue on the repository.

---

**Built with ❤️ for the agricultural community**
