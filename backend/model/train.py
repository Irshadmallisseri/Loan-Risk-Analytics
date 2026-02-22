import os
import logging
from datetime import datetime

import pandas as pd
import joblib
import sklearn

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score


# -------------------------------
# Logging Configuration
# -------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)


# -------------------------------
# Path Configuration
# -------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "../data/train.csv")
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")


def load_data():
    logger.info("Loading dataset...")
    df = pd.read_csv(DATA_PATH)
    logger.info(f"Dataset loaded with shape: {df.shape}")
    return df


def preprocess_and_split(df: pd.DataFrame):
    logger.info("Starting preprocessing...")

    # Drop ID column if exists
    if "Loan_ID" in df.columns:
        df.drop("Loan_ID", axis=1, inplace=True)

    # Encode target
    df["Loan_Status"] = df["Loan_Status"].map({"Y": 1, "N": 0})

    # Feature Engineering
    df["TotalIncome"] = df["ApplicantIncome"] + df["CoapplicantIncome"]
    df["EMI_Ratio"] = df["LoanAmount"] / (df["TotalIncome"] + 1)

    X = df.drop("Loan_Status", axis=1)
    y = df["Loan_Status"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        stratify=y,
        random_state=42
    )

    logger.info("Data split completed.")
    return X_train, X_test, y_train, y_test


def build_pipeline(X_train):
    logger.info("Building preprocessing and model pipeline...")

    numeric_features = X_train.select_dtypes(
        include=["int64", "float64"]
    ).columns.tolist()

    categorical_features = X_train.select_dtypes(
        include=["object"]
    ).columns.tolist()

    numeric_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ])

    categorical_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ])

    preprocessor = ColumnTransformer([
        ("num", numeric_pipeline, numeric_features),
        ("cat", categorical_pipeline, categorical_features)
    ])

    model = RandomForestClassifier(
        n_estimators=200,
        max_depth=6,
        class_weight="balanced",
        random_state=42
    )

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("classifier", model)
    ])

    return pipeline


def train_and_evaluate(pipeline, X_train, X_test, y_train, y_test):
    logger.info("Training model...")
    pipeline.fit(X_train, y_train)

    logger.info("Evaluating model...")
    y_pred = pipeline.predict(X_test)
    y_prob = pipeline.predict_proba(X_test)[:, 1]

    report = classification_report(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)

    logger.info("\nClassification Report:\n%s", report)
    logger.info("ROC-AUC Score: %.4f", roc_auc)

    return pipeline, report, roc_auc


def save_model(pipeline, report, roc_auc):
    logger.info("Saving model with metadata...")

    metadata = {
        "sklearn_version": sklearn.__version__,
        "trained_at_utc": datetime.utcnow().isoformat(),
        "roc_auc": roc_auc
    }

    bundle = {
        "model": pipeline,
        "metadata": metadata
    }

    joblib.dump(bundle, MODEL_PATH)

    logger.info(f"Model saved successfully at: {MODEL_PATH}")
    logger.info(f"Training timestamp (UTC): {metadata['trained_at_utc']}")


def main():
    df = load_data()
    X_train, X_test, y_train, y_test = preprocess_and_split(df)
    pipeline = build_pipeline(X_train)
    pipeline, report, roc_auc = train_and_evaluate(
        pipeline,
        X_train,
        X_test,
        y_train,
        y_test
    )
    save_model(pipeline, report, roc_auc)


if __name__ == "__main__":
    main()