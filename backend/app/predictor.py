import pandas as pd
import joblib
import logging
import shap
import numpy as np

from app.config import MODEL_PATH

logger = logging.getLogger(__name__)

try:
    bundle = joblib.load(MODEL_PATH)
    pipeline = bundle["model"]
    metadata = bundle.get("metadata", {})

    preprocessor = pipeline.named_steps["preprocessor"]
    classifier = pipeline.named_steps["classifier"]

    logger.info("Model and SHAP components loaded successfully.")

except Exception as e:
    logger.exception("Failed to load model.")
    raise RuntimeError("Model loading failed.") from e


def predict_loan(data: dict) -> dict:
    df = pd.DataFrame([data])

    df["TotalIncome"] = df["ApplicantIncome"] + df["CoapplicantIncome"]
    df["EMI_Ratio"] = df["LoanAmount"] / (df["TotalIncome"] + 1)

    prediction = pipeline.predict(df)[0]
    probability = pipeline.predict_proba(df)[0][1]

    return {
        "prediction": "Approved" if prediction == 1 else "Rejected",
        "approval_probability": round(float(probability), 3)
    }


def explain_prediction(data: dict) -> dict:
    df = pd.DataFrame([data])

    df["TotalIncome"] = df["ApplicantIncome"] + df["CoapplicantIncome"]
    df["EMI_Ratio"] = df["LoanAmount"] / (df["TotalIncome"] + 1)

    # Transform features
    X_processed = preprocessor.transform(df)

    # SHAP Explainer
    explainer = shap.TreeExplainer(classifier)
    shap_values = explainer.shap_values(X_processed)

    # Get feature names after encoding
    feature_names = preprocessor.get_feature_names_out()

    # For binary classification, take positive class
    shap_vals = shap_values[1][0]

    feature_contributions = {
        name: round(float(value), 4)
        for name, value in sorted(
            zip(feature_names, shap_vals),
            key=lambda x: abs(x[1]),
            reverse=True
        )[:10]
    }

    prediction = pipeline.predict(df)[0]
    probability = pipeline.predict_proba(df)[0][1]

    return {
        "prediction": "Approved" if prediction == 1 else "Rejected",
        "approval_probability": round(float(probability), 3),
        "top_feature_contributions": feature_contributions
    }


def get_model_info() -> dict:
    return {
        "model_type": type(classifier).__name__,
        "sklearn_version": metadata.get("sklearn_version"),
        "trained_at_utc": metadata.get("trained_at_utc")
    }


def get_metrics() -> dict:
    return {
        "roc_auc": metadata.get("roc_auc"),
        "n_estimators": classifier.n_estimators,
        "max_depth": classifier.max_depth
    }