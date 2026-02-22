import React, { useState } from "react";
import { explainLoan } from "../api";

const LoanForm = ({ setResult }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    Gender: "Male",
    Married: "Yes",
    Dependents: "0",
    Education: "Graduate",
    Self_Employed: "No",
    ApplicantIncome: 5000,
    CoapplicantIncome: 0,
    LoanAmount: 150,
    Loan_Amount_Term: 360,
    Credit_History: 1,
    Property_Area: "Urban"
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (type === "number") {
      setFormData((prev) => ({ ...prev, [name]: value === "" ? "" : Number(value) }));
      return;
    }

    if (name === "Credit_History") {
      setFormData((prev) => ({ ...prev, [name]: Number(value) }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const e = {};

    if (!formData.ApplicantIncome || formData.ApplicantIncome <= 0) {
      e.ApplicantIncome = "Applicant income must be greater than 0 (monthly).";
    }
    if (formData.CoapplicantIncome < 0) {
      e.CoapplicantIncome = "Coapplicant income cannot be negative.";
    }
    if (!formData.LoanAmount || formData.LoanAmount <= 0) {
      e.LoanAmount = "Loan amount must be greater than 0 (in 1000s).";
    }
    if (!formData.Loan_Amount_Term || formData.Loan_Amount_Term < 12) {
      e.Loan_Amount_Term = "Loan term should be at least 12 months.";
    }
    if (![0, 1].includes(Number(formData.Credit_History))) {
      e.Credit_History = "Credit history must be 1 (good) or 0 (poor).";
    }

    if (!["0", "1", "2", "3+"].includes(String(formData.Dependents))) {
      e.Dependents = "Select valid dependents value.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    if (!validate()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    try {
      setLoading(true);
      const response = await explainLoan(formData);
      setResult(response);
    } catch (err) {
      alert("Prediction failed. Please ensure backend is running and reachable.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-background border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-accentGreen outline-none text-sm";

  const HelperText = ({ id, children }) => (
    <p id={id} className="text-xs text-mutedText mt-1">
      {children}
    </p>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {Object.keys(errors).length > 0 && (
        <div className="bg-[#3b4252] p-3 rounded-md border border-red-600 text-sm">
          <strong className="block mb-1">Please fix the following:</strong>
          <ul className="list-disc pl-5">
            {Object.entries(errors).map(([k, v]) => (
              <li key={k}>{v}</li>
            ))}
          </ul>
        </div>
      )}

      <section aria-labelledby="personal-heading" className="space-y-3">
        <h2 id="personal-heading" className="text-xl font-semibold">Personal Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="Gender" className="block text-sm font-medium">Gender</label>
            <select
              id="Gender"
              name="Gender"
              value={formData.Gender}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="gender-help"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <HelperText id="gender-help">Select applicant gender (used in dataset as categorical).</HelperText>
          </div>

          <div>
            <label htmlFor="Married" className="block text-sm font-medium">Married</label>
            <select
              id="Married"
              name="Married"
              value={formData.Married}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="married-help"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <HelperText id="married-help">Marital status (Yes/No).</HelperText>
          </div>

          <div>
            <label htmlFor="Dependents" className="block text-sm font-medium">Dependents</label>
            <select
              id="Dependents"
              name="Dependents"
              value={formData.Dependents}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="dependents-help"
            >
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3+">3+</option>
            </select>
            <HelperText id="dependents-help">Number of dependents. Use "3+" for three or more.</HelperText>
          </div>

          <div>
            <label htmlFor="Education" className="block text-sm font-medium">Education</label>
            <select
              id="Education"
              name="Education"
              value={formData.Education}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="education-help"
            >
              <option value="Graduate">Graduate</option>
              <option value="Not Graduate">Not Graduate</option>
            </select>
            <HelperText id="education-help">Highest education status.</HelperText>
          </div>
        </div>
      </section>

      <section aria-labelledby="financial-heading" className="space-y-3">
        <h2 id="financial-heading" className="text-xl font-semibold">Financial Details</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ApplicantIncome" className="block text-sm font-medium">Applicant Income (monthly)</label>
            <input
              id="ApplicantIncome"
              name="ApplicantIncome"
              type="number"
              min="0"
              value={formData.ApplicantIncome}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="appincome-help"
              placeholder="e.g., 5000"
            />
            <HelperText id="appincome-help">Monthly income of primary applicant (numeric). Used to compute repayment capacity.</HelperText>
            {errors.ApplicantIncome && <p className="text-xs text-red-400 mt-1">{errors.ApplicantIncome}</p>}
          </div>

          <div>
            <label htmlFor="CoapplicantIncome" className="block text-sm font-medium">Coapplicant Income (monthly)</label>
            <input
              id="CoapplicantIncome"
              name="CoapplicantIncome"
              type="number"
              min="0"
              value={formData.CoapplicantIncome}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="coappincome-help"
              placeholder="e.g., 2000"
            />
            <HelperText id="coappincome-help">Monthly income of co-applicant (0 if none).</HelperText>
            {errors.CoapplicantIncome && <p className="text-xs text-red-400 mt-1">{errors.CoapplicantIncome}</p>}
          </div>

          <div>
            <label htmlFor="Self_Employed" className="block text-sm font-medium">Self Employed</label>
            <select
              id="Self_Employed"
              name="Self_Employed"
              value={formData.Self_Employed}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="selfemp-help"
            >
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
            <HelperText id="selfemp-help">Indicates if the applicant is self-employed. This can affect risk profile in dataset.</HelperText>
          </div>

          <div>
            <label htmlFor="TotalIncome" className="block text-sm font-medium">Total Income (derived)</label>
            <input
              id="TotalIncome"
              name="TotalIncome"
              type="text"
              value={Number(formData.ApplicantIncome + formData.CoapplicantIncome)}
              readOnly
              className="w-full bg-[#0b1220] border border-slate-700 rounded-md p-2 text-sm"
              aria-describedby="totincome-help"
            />
            <HelperText id="totincome-help">Computed as ApplicantIncome + Coapplicant Income.</HelperText>
          </div>
        </div>
      </section>

      <section aria-labelledby="loan-heading" className="space-y-3">
        <h2 id="loan-heading" className="text-xl font-semibold">Loan Details</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="LoanAmount" className="block text-sm font-medium">Loan Amount (in 1000s)</label>
            <input
              id="LoanAmount"
              name="LoanAmount"
              type="number"
              min="0"
              value={formData.LoanAmount}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="loanamt-help"
              placeholder="e.g., 150 (means 150,000)"
            />
            <HelperText id="loanamt-help">Enter loan amount in thousands. Example: 150 = ₹150,000.</HelperText>
            {errors.LoanAmount && <p className="text-xs text-red-400 mt-1">{errors.LoanAmount}</p>}
          </div>

          <div>
            <label htmlFor="Loan_Amount_Term" className="block text-sm font-medium">Loan Term (months)</label>
            <input
              id="Loan_Amount_Term"
              name="Loan_Amount_Term"
              type="number"
              min="12"
              value={formData.Loan_Amount_Term}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="term-help"
              placeholder="e.g., 360"
            />
            <HelperText id="term-help">Loan tenure in months (e.g., 360 = 30 years).</HelperText>
            {errors.Loan_Amount_Term && <p className="text-xs text-red-400 mt-1">{errors.Loan_Amount_Term}</p>}
          </div>

          <div>
            <label htmlFor="Credit_History" className="block text-sm font-medium">Credit History</label>
            <select
              id="Credit_History"
              name="Credit_History"
              value={formData.Credit_History}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="cred-help"
            >
              <option value={1}>Positive (has previous good record)</option>
              <option value={0}>Negative / No history</option>
            </select>
            {errors.Credit_History && <p className="text-xs text-red-400 mt-1">{errors.Credit_History}</p>}
          </div>

          <div>
            <label htmlFor="Property_Area" className="block text-sm font-medium">Property Area</label>
            <select
              id="Property_Area"
              name="Property_Area"
              value={formData.Property_Area}
              onChange={handleChange}
              className={inputStyle}
              aria-describedby="prop-help"
            >
              <option value="Urban">Urban</option>
              <option value="Semiurban">Semiurban</option>
              <option value="Rural">Rural</option>
            </select>
            <HelperText id="prop-help">Location type of the property.</HelperText>
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accentGreen hover:bg-green-600 transition-all p-3 rounded-lg font-semibold shadow-md"
      >
        {loading ? "Processing..." : "Predict Loan Approval"}
      </button>
    </form>
  );
};

export default LoanForm;