import ShapChart from "./ShapChart";
import ProbabilityGauge from "./ProbabilityGauge";

const ResultCard = ({ result }) => {
  if (!result) {
    return (
      <div className="text-mutedText text-center mt-10">
        Submit applicant details to view prediction results.
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-xl font-semibold mb-3">Prediction Summary</h2>
        <div
          className={`inline-block px-4 py-2 rounded-full font-bold text-sm ${
            result.prediction === "Approved"
              ? "bg-accentGreen text-black"
              : "bg-accentRed text-white"
          }`}
        >
          {result.prediction}
        </div>
      </div>

      <ProbabilityGauge probability={result.approval_probability} />

      <div className="border-t border-slate-600 pt-6">
        <h3 className="text-lg font-semibold mb-2">
          Feature Contribution Analysis
        </h3>
        <p className="text-mutedText text-sm mb-4">
          Green features increase approval likelihood. Red features decrease it.
        </p>

        <div className="bg-background p-4 rounded-lg">
          <ShapChart data={result.top_feature_contributions} />
        </div>
      </div>

    </div>
  );
};

export default ResultCard;