import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function AlertsLineChart({ data }) {
  const chartData = {
    labels: data.map((item) => item._id),

    datasets: [
      {
        label: "Alerts",

        data: data.map((item) => item.count),

        borderColor: "#3b82f6",

        backgroundColor: "#93c5fd",

        tension: 0.4,

        fill: false,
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
        Alerts Per Day
      </h2>

      <Line data={chartData} />
    </div>
  );
}

export default AlertsLineChart;