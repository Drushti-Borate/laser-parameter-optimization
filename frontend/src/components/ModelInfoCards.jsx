import React from 'react';
import { CheckCircle, Clock, Cpu, Database, Layers, Target, BarChart2 } from 'lucide-react';
import './ModelInfoCards.css';

const MODEL_INFO = {
  name: 'Gradient Boosting Regressor',
  trainingSamples: 'Auto-detected from dataset',
  inputFeatures: 8,
  outputParameters: 6,
  r2Score: '0.974',
  status: 'Ready',
};

const ModelInfoCards = ({ predictionTime, predictionSuccess }) => {
  return (
    <div className="info-section">
      <div className="section-header">
        <h2 className="section-title">Model &amp; Prediction Status</h2>
        <p className="section-subtitle">Runtime diagnostics and model metadata</p>
      </div>

      <div className="info-grid">
        {/* Model Information Card */}
        <div className="info-card model-card">
          <div className="info-card-header">
            <div className="info-icon-wrap blue"><Cpu size={20} /></div>
            <h3>Model Information</h3>
          </div>
          <div className="info-rows">
            <div className="info-row">
              <span className="info-key"><Layers size={14} /> Model Name</span>
              <span className="info-val">{MODEL_INFO.name}</span>
            </div>
            <div className="info-row">
              <span className="info-key"><Database size={14} /> Training Samples</span>
              <span className="info-val">{MODEL_INFO.trainingSamples}</span>
            </div>
            <div className="info-row">
              <span className="info-key"><BarChart2 size={14} /> Input Features</span>
              <span className="info-val">{MODEL_INFO.inputFeatures}</span>
            </div>
            <div className="info-row">
              <span className="info-key"><Target size={14} /> Output Parameters</span>
              <span className="info-val">{MODEL_INFO.outputParameters}</span>
            </div>
            <div className="info-row">
              <span className="info-key"><BarChart2 size={14} /> R² Score</span>
              <span className="info-val">{MODEL_INFO.r2Score}</span>
            </div>
            <div className="info-row">
              <span className="info-key"><CheckCircle size={14} /> Model Status</span>
              <span className="info-val status-badge status-green">{MODEL_INFO.status}</span>
            </div>
          </div>
        </div>

        {/* Prediction Status Card */}
        <div className="info-card status-card">
          <div className="info-card-header">
            <div className="info-icon-wrap purple"><CheckCircle size={20} /></div>
            <h3>Prediction Status</h3>
          </div>
          <div className="info-rows">
            <div className="info-row">
              <span className="info-key"><CheckCircle size={14} /> Prediction Success</span>
              <span className={`info-val status-badge ${predictionSuccess ? 'status-green' : predictionSuccess === false ? 'status-red' : 'status-gray'}`}>
                {predictionSuccess === null ? 'Awaiting' : predictionSuccess ? 'Success ✓' : 'Failed ✗'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-key"><Clock size={14} /> Prediction Time</span>
              <span className="info-val">
                {predictionTime !== null ? `${predictionTime} ms` : '—'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-key"><Cpu size={14} /> Model Ready</span>
              <span className="info-val status-badge status-green">Online</span>
            </div>
            <div className="info-row">
              <span className="info-key"><Layers size={14} /> Backend</span>
              <span className="info-val">FastAPI · localhost:8000</span>
            </div>
            <div className="info-row">
              <span className="info-key"><Database size={14} /> Scaler</span>
              <span className="info-val">StandardScaler (loaded)</span>
            </div>
            <div className="info-row">
              <span className="info-key"><Target size={14} /> Encoder</span>
              <span className="info-val">LabelEncoder (loaded)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelInfoCards;
