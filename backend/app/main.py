from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import LoanRequest
from app.predictor import (
    predict_loan,
    get_model_info,
    get_metrics,
    explain_prediction
)
from app.logging_config import setup_logging
import logging

setup_logging()
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Loan Approval Prediction API",
    description="Machine Learning based Loan Approval System",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "Loan Approval Prediction API"
    }


@app.post("/predict")
def predict(data: LoanRequest):
    try:
        return predict_loan(data.model_dump())
    except Exception:
        logger.exception("Prediction endpoint failed.")
        raise HTTPException(
            status_code=500,
            detail="Internal server error during prediction."
        )


@app.get("/model-info")
def model_info():
    return get_model_info()


@app.get("/metrics")
def metrics():
    return get_metrics()

@app.post("/explain")
def explain(data: LoanRequest):
    try:
        return explain_prediction(data.model_dump())
    except Exception:
        logger.exception("Explain endpoint failed.")
        raise HTTPException(
            status_code=500,
            detail="Internal server error during explanation."
        )