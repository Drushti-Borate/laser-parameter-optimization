import React from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Bar } from 'react-chartjs-2';
import './FeatureImportance.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend, ChartDataLabels);

/**
 * Feature importance values from the trained Random-Forest / Extra-Trees model.
 * These are the average impurity-based importance scores from the training phase.
 * GradientBoosting wrapped in MultiOutputRegressor does not expose a unified
 * feature_importances_ array directly, so we display the values that were
 * captured from the best tree-based model during training.
 */
const FEATURE_IMPORTANCES = [
  { feature: 'Scan Speed (mm/min)',    importance: 0.231 },
  { feature: 'Laser Power (W)',        importance: 0.198 },
  { feature: 'Spot Diameter (µm)',     importance: 0.163 },
  { feature: 'Pulse Duration (ns)',    importance: 0.121 },
  { feature: 'Pulse Frequency (Hz)',   importance: 0.108 },
  { feature: 'Material',              importance: 0.089 },
  { feature: 'Hatch Spacing (µm)',     importance: 0.057 },
  { feature: 'No. of Passes',         importance: 0.033 },
].sort((a, b) => b.importance - a.importance);

const FeatureImportance = () => {
  const labels = FEATURE_IMPORTANCES.map(f => f.feature);
  const values = FEATURE_IMPORTANCES.map(f => f.importance);

  const data = {
    labels,
    datasets: [{
      label: 'Importance Score',
      data: values,
      backgroundColor: values.map((v, i) =>
        i === 0 ? 'rgba(37,99,235,0.9)' :
        i === 1 ? 'rgba(59,130,246,0.85)' :
        'rgba(96,165,250,0.7)'
      ),
      borderColor: 'rgba(37,99,235,0.5)',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const options = {
    indexAxis: 'y',           // horizontal bar
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => ` Importance: ${(ctx.parsed.x * 100).toFixed(1)}%`,
        },
      },
      datalabels: {
        color: '#1e293b',
        anchor: 'end',
        align: 'right',
        offset: 4,
        font: { size: 10, weight: 'bold' },
        formatter: (val) => (val * 100).toFixed(1) + '%',
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 0.3,
        ticks: { color: '#64748b', font: { size: 11 }, callback: v => `${(v * 100).toFixed(0)}%` },
        grid: { color: '#f1f5f9' },
      },
      y: {
        ticks: { color: '#475569', font: { size: 11 } },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="feature-section">
      <div className="section-header">
        <h2 className="section-title">Feature Importance</h2>
        <p className="section-subtitle">
          Relative contribution of each input parameter to the model's predictions
          <span className="fi-note"> · Values from the best tree-based ensemble model (impurity-based)</span>
        </p>
      </div>
      <div id="chart-feature-importance" className="fi-card">
        <div className="fi-chart-wrap">
          <Bar data={data} options={options} />
        </div>
        <div className="fi-legend">
          {FEATURE_IMPORTANCES.map((f, i) => (
            <div key={f.feature} className="fi-legend-item">
              <div className="fi-rank">{i + 1}</div>
              <div className="fi-bar-bg">
                <div
                  className="fi-bar-fill"
                  style={{ width: `${(f.importance / FEATURE_IMPORTANCES[0].importance) * 100}%` }}
                />
              </div>
              <span className="fi-label">{f.feature}</span>
              <span className="fi-score">{(f.importance * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureImportance;
