import React from 'react';
import { X, LayoutDashboard, User, Zap, Target, Info } from 'lucide-react';
import './HistoryModal.css';

const Section = ({ icon: Icon, title, children }) => (
  <div className="modal-section">
    <div className="modal-section-title">
      <Icon size={16} />
      <span>{title}</span>
    </div>
    <div className="modal-section-body">{children}</div>
  </div>
);

const InfoRow = ({ label, value }) => (
  <div className="modal-info-row">
    <span className="modal-label">{label}</span>
    <span className="modal-value">{value}</span>
  </div>
);

const HistoryModal = ({ record, onClose, onLoadToDashboard }) => {
  if (!record) return null;

  const { prediction_id, timestamp, model_name, prediction_time, inputs, outputs, model_info, status } = record;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{prediction_id}</h2>
            <p className="modal-subtitle">
              {new Date(timestamp).toLocaleString()} &nbsp;·&nbsp; <span className="modal-status">{status}</span>
            </p>
          </div>
          <div className="modal-header-actions">
            <button className="btn btn-primary modal-load-btn" onClick={onLoadToDashboard}>
              <LayoutDashboard size={16} /> Load to Dashboard
            </button>
            <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">

          {/* Meta */}
          <Section icon={Info} title="Prediction Details">
            <div className="modal-grid-2">
              <InfoRow label="Model" value={model_name} />
              <InfoRow label="Prediction Time" value={prediction_time} />
              <InfoRow label="Algorithm" value={model_info?.algorithm} />
              <InfoRow label="Status" value={status} />
            </div>
          </Section>

          {/* Input Parameters */}
          <Section icon={User} title="Input Parameters">
            <div className="modal-grid-2">
              {inputs && Object.entries(inputs).map(([key, val]) => (
                <InfoRow key={key} label={key} value={val} />
              ))}
            </div>
          </Section>

          {/* Predicted Outputs */}
          <Section icon={Target} title="Predicted Outputs">
            <div className="modal-outputs-grid">
              {outputs && Object.entries(outputs).map(([key, val]) => (
                <div key={key} className="modal-output-card">
                  <div className="modal-output-label">{key}</div>
                  <div className="modal-output-value">{typeof val === 'number' ? val.toFixed(4) : val}</div>
                </div>
              ))}
            </div>
          </Section>

          {/* Model Info */}
          <Section icon={Zap} title="Model Information">
            <div className="modal-grid-2">
              {model_info && Object.entries(model_info).map(([key, val]) => (
                <InfoRow key={key} label={key.replace(/_/g, ' ')} value={val} />
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;
