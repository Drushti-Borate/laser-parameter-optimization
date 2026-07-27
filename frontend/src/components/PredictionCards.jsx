import React, { useState } from 'react';
import { Target, Maximize, Zap, Sparkles, Waves, BarChart2, Download, ChevronDown } from 'lucide-react';
import { generatePDF } from '../utils/generatePDF';
import { generateCSV } from '../utils/generateCSV';
import './PredictionCards.css';

const PredictionCards = ({ results, formData }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  if (!results) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <BarChart2 size={48} />
        </div>
        <h3>No Predictions Yet</h3>
        <p>Enter parameters on the left and click Predict to see the results.</p>
      </div>
    );
  }

  const cards = [
    {
      key: 'Dimple Diameter (µm)',
      title: 'Dimple Diameter',
      value: results['Dimple Diameter (µm)']?.toFixed(2),
      unit: 'µm',
      desc: 'Width of the ablated zone',
      icon: <Target size={24} />,
      color: 'blue'
    },
    {
      key: 'Dimple Depth (µm)',
      title: 'Dimple Depth',
      value: results['Dimple Depth (µm)']?.toFixed(2),
      unit: 'µm',
      desc: 'Penetration of the ablation',
      icon: <Maximize size={24} />,
      color: 'purple'
    },
    {
      key: 'HAZ (µm)',
      title: 'HAZ',
      value: results['HAZ (µm)']?.toFixed(2),
      unit: 'µm',
      desc: 'Heat Affected Zone width',
      icon: <Zap size={24} />,
      color: 'orange'
    },
    {
      key: 'Spatter Index',
      title: 'Spatter Index',
      value: results['Spatter Index']?.toFixed(3),
      unit: '',
      desc: 'Metric of molten ejection',
      icon: <Sparkles size={24} />,
      color: 'yellow'
    },
    {
      key: 'Surface Roughness Ra (µm)',
      title: 'Surface Roughness',
      value: results['Surface Roughness Ra (µm)']?.toFixed(2),
      unit: 'µm (Ra)',
      desc: 'Average surface texture',
      icon: <Waves size={24} />,
      color: 'teal'
    },
    {
      key: 'MRR (mm3/min)',
      title: 'MRR',
      value: results['MRR (mm3/min)']?.toFixed(4),
      unit: 'mm³/min',
      desc: 'Material Removal Rate',
      icon: <BarChart2 size={24} />,
      color: 'green'
    }
  ];

  const handleDownloadPDF = () => {
    generatePDF(formData, results);
    setIsDropdownOpen(false);
  };

  const handleDownloadCSV = () => {
    generateCSV(formData, results);
    setIsDropdownOpen(false);
  };

  return (
    <>
      <div className="results-toolbar">
        <p className="results-count">6 predictions generated</p>
        <div className="dropdown-container">
          <button className="btn-download" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <Download size={16} />
            Download Report
            <ChevronDown size={14} />
          </button>
          {isDropdownOpen && (
            <div className="download-dropdown">
              <button className="dropdown-item" onClick={handleDownloadPDF}>📄 Download PDF Report</button>
              <button className="dropdown-item" onClick={handleDownloadCSV}>📊 Download CSV Report</button>
            </div>
          )}
        </div>
      </div>
      <div className="prediction-grid">
        {cards.map((card, index) => (
          <div
            key={card.key}
            className="prediction-card animate-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`card-icon-wrapper bg-${card.color}`}>
              {card.icon}
            </div>
            <div className="card-content">
              <h4 className="card-title">{card.title}</h4>
              <div className="card-value-row">
                <span className="card-value">{card.value}</span>
                <span className="card-unit">{card.unit}</span>
              </div>
              <p className="card-desc">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PredictionCards;
