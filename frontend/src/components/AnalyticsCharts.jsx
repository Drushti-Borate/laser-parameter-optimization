import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  RadialLinearScale, PointElement, LineElement,
  ArcElement, Tooltip, Legend, Filler,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Bar, Radar, Doughnut } from 'react-chartjs-2';
import './AnalyticsCharts.css';

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  RadialLinearScale, PointElement, LineElement,
  ArcElement, Tooltip, Legend, Filler, ChartDataLabels
);

const OUTPUT_LABELS  = ['Dimple Diam.', 'Dimple Depth', 'HAZ', 'Spatter Idx', 'Roughness', 'MRR'];
const OUTPUT_KEYS    = [
  'Dimple Diameter (µm)', 'Dimple Depth (µm)', 'HAZ (µm)',
  'Spatter Index', 'Surface Roughness Ra (µm)', 'MRR (mm3/min)'
];
const RADAR_LABELS   = ['Dimple Diam.', 'Dimple Depth', 'HAZ', 'Roughness', 'MRR'];
const RADAR_KEYS     = [
  'Dimple Diameter (µm)', 'Dimple Depth (µm)', 'HAZ (µm)',
  'Surface Roughness Ra (µm)', 'MRR (mm3/min)'
];

const BLUE_PALETTE = [
  'rgba(37,99,235,0.85)',
  'rgba(59,130,246,0.85)',
  'rgba(96,165,250,0.85)',
  'rgba(147,197,253,0.85)',
  'rgba(168,85,247,0.85)',
  'rgba(14,165,233,0.85)',
];

const AnalyticsCharts = ({ results, formData }) => {
  if (!results || !formData) return null;

  // ── Bar Chart: predicted output values ──────────────────────────
  const barData = {
    labels: OUTPUT_LABELS,
    datasets: [{
      label: 'Predicted Value',
      data: OUTPUT_KEYS.map(k => results[k] ?? 0),
      backgroundColor: BLUE_PALETTE,
      borderColor: BLUE_PALETTE.map(c => c.replace('0.85', '1')),
      borderWidth: 1.5,
      borderRadius: 6,
    }],
  };
  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.y.toFixed(4)}` } },
      datalabels: {
        color: '#1e293b',
        anchor: 'end',
        align: 'top',
        offset: 4,
        font: { size: 10, weight: 'bold' },
        formatter: (val) => val.toFixed(2),
      }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { color: '#64748b', font: { size: 11 } } },
      x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 11 } } },
    },
  };

  // ── Radar Chart: normalised predictions ─────────────────────────
  const radarValues = RADAR_KEYS.map(k => results[k] ?? 0);
  const radarMax    = Math.max(...radarValues, 1);
  const radarNorm   = radarValues.map(v => parseFloat(((v / radarMax) * 100).toFixed(2)));
  const radarData   = {
    labels: RADAR_LABELS,
    datasets: [{
      label: 'Normalised Output (%)',
      data: radarNorm,
      backgroundColor: 'rgba(37,99,235,0.15)',
      borderColor: 'rgba(37,99,235,0.8)',
      pointBackgroundColor: 'rgba(37,99,235,1)',
      borderWidth: 2,
      pointRadius: 4,
      fill: true,
    }],
  };
  const radarOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#64748b', font: { size: 11 } } },
      datalabels: {
        color: '#2563eb',
        anchor: 'end',
        align: 'end',
        offset: 2,
        font: { size: 10, weight: 'bold' },
        formatter: (val) => val + '%',
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        min: 0, max: 100,
        ticks: { color: '#94a3b8', font: { size: 10 }, stepSize: 25 },
        grid: { color: '#e2e8f0' },
        pointLabels: { color: '#475569', font: { size: 11 } },
      },
    },
  };

  // ── Doughnut: input parameter proportions ───────────────────────
  const numInputs = [
    'Laser Power (W)', 'Pulse Frequency (Hz)', 'Pulse Duration (ns)',
    'Scan Speed (mm/min)', 'Hatch Spacing (µm)', 'No. of Passes', 'Spot Diameter (µm)'
  ];
  const doughnutValues = numInputs.map(k => Math.abs(Number(formData[k]) || 0));
  const doughnutTotal  = doughnutValues.reduce((a, b) => a + b, 0) || 1;
  const doughnutLabels = ['Laser Pwr', 'Frequency', 'Pulse Dur.', 'Scan Spd', 'Hatch Sp.', 'Passes', 'Spot Dia.'];
  const doughnutData = {
    labels: doughnutLabels,
    datasets: [{
      data: doughnutValues.map(v => parseFloat(((v / doughnutTotal) * 100).toFixed(2))),
      backgroundColor: [
        '#2563eb','#3b82f6','#60a5fa','#93c5fd','#a855f7','#14b8a6','#f97316'
      ],
      borderWidth: 2,
      borderColor: '#ffffff',
      hoverOffset: 8,
    }],
  };
  const doughnutOptions = {
    responsive: true,
    cutout: '65%',
    plugins: {
      legend: { position: 'bottom', labels: { color: '#64748b', font: { size: 11 }, boxWidth: 12 } },
      tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed.toFixed(1)}%` } },
      datalabels: {
        color: '#ffffff',
        font: { size: 11, weight: 'bold' },
        formatter: (val) => val > 5 ? val.toFixed(0) + '%' : '',
      }
    },
  };

  return (
    <div className="charts-section">
      <div className="section-header">
        <h2 className="section-title">Analytics &amp; Visualizations</h2>
        <p className="section-subtitle">Visual breakdown of predicted outputs and input distributions</p>
      </div>

      <div className="charts-full-width-container">
        {/* Bar Chart */}
        <div id="chart-bar" className="chart-card">
          <h4 className="chart-title">Predicted Outputs — Bar Chart</h4>
          <div className="chart-body">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        {/* Radar Chart */}
        <div id="chart-radar" className="chart-card">
          <h4 className="chart-title">Output Profile — Radar Chart <span className="badge">Normalised</span></h4>
          <div className="chart-body chart-body--radar">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>

        {/* Doughnut Chart */}
        <div id="chart-doughnut" className="chart-card">
          <h4 className="chart-title">Input Parameter Distribution — Doughnut</h4>
          <div className="chart-body chart-body--doughnut">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
