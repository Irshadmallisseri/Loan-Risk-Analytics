from pydantic import BaseModel, Field

class LoanRequest(BaseModel):
    Gender: str = Field(..., min_length=1)
    Married: str = Field(..., min_length=1)
    Dependents: str = Field(..., min_length=1)
    Education: str = Field(..., min_length=1)
    Self_Employed: str = Field(..., min_length=1)
    ApplicantIncome: float = Field(..., gt=0)
    CoapplicantIncome: float = Field(..., ge=0)
    LoanAmount: float = Field(..., gt=0)
    Loan_Amount_Term: float = Field(..., gt=0)
    Credit_History: float = Field(..., ge=0, le=1)
    Property_Area: str = Field(..., min_length=1)

class LoanResponse(BaseModel):
    prediction: str = Field(..., pattern="^(Approved|Rejected)$")
    approval_probability: float = Field(..., ge=0, le=1)