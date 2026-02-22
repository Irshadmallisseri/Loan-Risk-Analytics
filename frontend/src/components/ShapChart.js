import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";

const ShapChart = ({ data }) => {
  if (!data) return null;
  const chartData = Object.entries(data).map(([key, value]) => ({
    feature: key.replace("num__", "").replace("cat__", "").replaceAll("_", " "),
    value: value,
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart layout="vertical" data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="feature" type="category" width={180} />
        <Tooltip />
        <Bar dataKey="value">
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.value >= 0 ? "#22c55e" : "#ef4444"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ShapChart;
