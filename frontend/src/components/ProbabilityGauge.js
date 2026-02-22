import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer
} from "recharts";

const ProbabilityGauge = ({ probability }) => {
  const percentage = probability * 100;

  const data = [
    {
      name: "Approval Probability",
      value: percentage,
      fill: percentage >= 50 ? "#22c55e" : "#ef4444"
    }
  ];

  return (
    <div className="text-center">
      <ResponsiveContainer width="100%" height={250}>
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar dataKey="value" />
        </RadialBarChart>
      </ResponsiveContainer>
      <p className="mt-2 text-lg font-semibold">
        {percentage.toFixed(2)}%
      </p>
    </div>
  );
};

export default ProbabilityGauge;