# Bank Loan Approval Prediction System

### Full-Stack Machine Learning Application with Explainable AI

A complete end-to-end Loan Approval Prediction System built using:

-   FastAPI (Backend)
-   React + Tailwind CSS (Frontend)
-   Random Forest Machine Learning Model
-   SHAP (Explainable AI)
-   Dockerized Full-Stack Deployment

This project demonstrates full-stack ML integration, financial risk
analytics, explainable AI visualization, and containerized deployment
suitable for academic and production-style environments.

------------------------------------------------------------------------

# 📌 Project Overview

The system predicts whether a loan application will be:

-   ✅ Approved
-   ❌ Rejected

Based on structured applicant information such as:

-   Personal details
-   Financial details
-   Loan details
-   Credit history

The backend processes data using a trained Random Forest classifier and
provides SHAP-based feature contribution analysis.\
The frontend visualizes predictions and explainability insights in a
fintech-style dashboard.

------------------------------------------------------------------------

# 🏗 Architecture Overview

    React Frontend (Port 3000)
            ↓
    FastAPI Backend (Port 8000)
            ↓
    Trained ML Model (Random Forest + SHAP)

-   Frontend sends structured JSON data
-   Backend preprocesses inputs
-   Model predicts approval probability
-   SHAP generates feature importance
-   Results returned to frontend for visualization

------------------------------------------------------------------------

# 🧠 Machine Learning Details (Backend)

### Model Type

-   Random Forest Classifier

### Feature Engineering

-   TotalIncome (Applicant + Coapplicant)
-   EMI Ratio
-   Encoded categorical variables

### Model Evaluation

-   Accuracy \~ 86%
-   ROC-AUC \~ 0.87

### Explainability

-   SHAP TreeExplainer
-   Feature contribution per prediction
-   Positive → pushes toward approval
-   Negative → pushes toward rejection

------------------------------------------------------------------------

# 📦 Repository Structure

    root/
     ├── backend/
     │     ├── app/
     │     ├── model/
     │     ├── data/
     │     ├── Dockerfile
     │     └── requirements.txt
     │
     ├── frontend/
     │     ├── src/
     │     ├── Dockerfile
     │     ├── tailwind.config.js
     │     └── package.json
     │
     ├── docker-compose.yml
     └── README.md

------------------------------------------------------------------------

# 🚀 Backend Setup

### Install Dependencies

``` bash
cd backend
pip install -r requirements.txt
```

### Train Model

``` bash
python -m model.train
```

### Run API

``` bash
uvicorn app.main:app --reload
```

Backend runs at:

    http://localhost:8000

### API Endpoints

  Method   Endpoint        Description
  -------- --------------- -----------------------------------------
  GET      `/`             Health check
  POST     `/predict`      Returns prediction + probability
  POST     `/explain`      Returns prediction + SHAP contributions
  GET      `/model-info`   Model metadata
  GET      `/metrics`      Model evaluation metrics

------------------------------------------------------------------------

# 🎨 Frontend Setup

### Install Dependencies

``` bash
cd frontend
npm install
```

### Start Development Server

``` bash
npm start
```

Frontend runs at:

    http://localhost:3000

### Environment Variable

By default frontend calls:

    http://localhost:8000

To override:

``` bash
REACT_APP_API_BASE=http://your-backend-url npm start
```

------------------------------------------------------------------------

# 📊 Frontend Features

### Loan Application Form

-   Structured sections
-   Client-side validation
-   Accessibility support
-   Self_Employed field included
-   Derived TotalIncome display

### Visualization

-   Approval / Rejection badge
-   Probability radial gauge
-   SHAP horizontal bar chart

### UI Design

-   Dark fintech dashboard theme
-   Tailwind CSS styling
-   Responsive grid layout
-   Card-based architecture

------------------------------------------------------------------------

# 🐳 Docker Deployment (Full Stack)

From repository root:

``` bash
docker compose up --build
```

Services:

  Service    URL
  ---------- -----------------------
  Frontend   http://localhost:3000
  Backend    http://localhost:8000

Frontend communicates with backend using Docker internal networking.

------------------------------------------------------------------------

# 🔐 CORS & Configuration

Ensure backend allows:

    http://localhost:3000

Or configure `allow_origins=["*"]` for development.

------------------------------------------------------------------------

# 🎓 Academic Value

This project demonstrates:

-   End-to-end ML deployment
-   REST API integration
-   Explainable AI visualization
-   Feature engineering
-   Financial risk modeling
-   Containerized full-stack architecture
-   Clean UI/UX design principles

It goes beyond basic ML modeling by integrating explainability and
production-style deployment.

------------------------------------------------------------------------

# 🧪 Testing & Validation

Backend: - Classification Report - ROC-AUC - Version-safe model loading

Frontend: - Input validation - Safe API error handling - Accessibility
compliance

------------------------------------------------------------------------

# 📄 License

This project is developed for academic and educational purposes.