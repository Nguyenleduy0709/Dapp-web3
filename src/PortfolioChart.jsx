import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PortfolioChart({ assets, prices }) {
  if (assets.length === 0) return null;

  const data = {
    labels: assets.map((a) => a.symbol),
    datasets: [
      {
        data: assets.map(
          (a) => a.amount * (prices[a.symbol] || 0)
        ),
        backgroundColor: [
          '#f7931a',
          '#3c3c3d',
          '#6fbcf0',
          '#9945ff',
          '#f3ba2f',
        ],
      },
    ],
  };

  return (
    <div style={{ marginTop: 24 }}>
      <h3>📊 Phân bổ tài sản</h3>
      <Doughnut data={data} />
    </div>
  );
}
