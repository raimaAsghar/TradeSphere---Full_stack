import React, { useContext } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import GeneralContext from "./GeneralContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const chartData = {
  labels: ["09:15", "10:00", "11:00", "12:00", "13:00", "14:00", "15:15"],
  datasets: [
    {
      label: "TRDSPH",
      data: [102.2, 104.1, 103.6, 106.4, 108.2, 107.7, 109.4],
      borderColor: "#4184f3",
      backgroundColor: "rgba(65, 132, 243, 0.2)",
      tension: 0.3,
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: "top" },
    title: { display: true, text: "Stock Price Chart (Dummy Data)" },
  },
};

const Apps = () => {
  const generalContext = useContext(GeneralContext);

  const handleTrade = (mode) => {
    generalContext.openTradeWindow("TRDSPH", mode);
  };

  return (
    <div>
      <h3 className="title">Stock Chart</h3>
      <div className="order-table" style={{ padding: "1rem" }}>
        <Line data={chartData} options={chartOptions} />
      </div>
      <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
        <button className="btn btn-blue" onClick={() => handleTrade("BUY")}>
          Buy TRDSPH
        </button>
        <button className="btn btn-green" onClick={() => handleTrade("SELL")}>
          Sell TRDSPH
        </button>
      </div>
    </div>
  );
};

export default Apps;