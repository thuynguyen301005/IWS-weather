/* eslint-disable react/prop-types */
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { TimeConverter } from '../../utils/TimeConverter';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const ForecastChart = ({ weatherArr, timezone, unit }) => {

  const temps = [];
  const times = [];
  const precipitations = [];

  for (let index = 0; index < 10; index++) {

    const weather = weatherArr[index];
    const time = TimeConverter(weather.dt, timezone).substring(11, 16);

    const rain = weather.rain ? weather.rain['3h'] : 0;
    const snow = weather.snow ? weather.snow['3h'] : 0;

    times.push(time);
    temps.push(weather.main.temp);
    precipitations.push(rain + snow);
  }

  const data = {
    labels: times,
    datasets: [

      {
        type: 'bar',
        label: 'Rain / Snow (mm)',
        data: precipitations,
        backgroundColor: 'rgba(0, 123, 255, 0.6)',
        borderColor: 'rgba(0, 123, 255, 1)',
        borderWidth: 1,
        borderRadius: 6,
        barThickness: 14,
        yAxisID: 'y-precip'
      },

      {
        type: 'line',
        label: `Temperature (${unit})`,
        data: temps,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.3)',
        tension: 0.4,
        borderWidth: 3,
        fill: false,
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 7,
        yAxisID: 'y-temp'
      }

    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },

    interaction: {
      mode: 'index',
      intersect: false
    },

    scales: {

      'y-temp': {
        position: 'left',
        title: {
          display: true,
          text: `Temperature (${unit})`
        }
      },

      'y-precip': {
        position: 'right',
        beginAtZero: true,
        title: {
          display: true,
          text: 'Rain / Snow (mm)'
        },
        grid: {
          drawOnChartArea: false
        }
      }

    }
  };

  return (
    <div className="type-1-chart" style={{ width: "100%", height: "100%" }}>
      <Chart type="bar" data={data} options={options} />
    </div>
  );
};
