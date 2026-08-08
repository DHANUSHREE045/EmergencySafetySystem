import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function StatusPieChart({ data }) {
  const chartData = {
    labels: data.map((item) => item.status),

    datasets: [
      {
        data: data.map((item) => item.count),

        backgroundColor: [
          "#facc15",
          "#3b82f6",
          "#22c55e",
          "#ef4444",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (
    <div
      style={{
        background: "var(--card)",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "var(--shadow)",
      }}
    >
      <h2
        style={{
          color: "var(--heading)",
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Alert Status Distribution
      </h2>

      <Pie data={chartData} />
    </div>
  );
}

export default StatusPieChart;