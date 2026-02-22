import React, { useState } from "react";
import Header from "./components/Header";
import LoanForm from "./components/LoanForm";
import ResultCard from "./components/ResultCard";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-background p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-xl shadow-card">
            <LoanForm setResult={setResult} />
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card">
            <ResultCard result={result} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;