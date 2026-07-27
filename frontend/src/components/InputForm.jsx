import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, AlertCircle } from 'lucide-react';
import './InputForm.css';

const DEFAULT_STATE = {
  Material: 'Ti6Al4V',
  'Laser Power (W)': 40,
  'Pulse Frequency (Hz)': 30000,
  'Pulse Duration (ns)': 100,
  'Scan Speed (mm/min)': 1200,
  'Hatch Spacing (µm)': 40,
  'No. of Passes': 3,
  'Spot Diameter (µm)': 50
};

const MATERIALS = ['40Cr13', 'Inconel 718', 'SS304', 'Ti6Al4V', 'Tool Steel'];

const InputForm = ({ onSubmit, isLoading, error, initialData }) => {
  const [formData, setFormData] = useState(initialData || DEFAULT_STATE);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'Material' ? value : Number(value)
    }));
  };

  const handleClear = () => {
    setFormData(DEFAULT_STATE);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="input-panel">
      <div className="panel-header">
        <h2>Process Parameters</h2>
        <p>Enter the laser settings to predict outcomes</p>
      </div>

      {error && (
        <div className="error-banner">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="parameter-form">
        <div className="form-group full-width">
          <label htmlFor="Material">Material</label>
          <select 
            id="Material" 
            name="Material" 
            value={formData.Material} 
            onChange={handleChange}
            className="form-control"
          >
            {MATERIALS.map(mat => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="Laser Power (W)">Laser Power (W)</label>
            <input 
              type="number" 
              step="0.1"
              id="Laser Power (W)" 
              name="Laser Power (W)" 
              value={formData['Laser Power (W)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="Pulse Frequency (Hz)">Frequency (Hz)</label>
            <input 
              type="number" 
              step="1"
              id="Pulse Frequency (Hz)" 
              name="Pulse Frequency (Hz)" 
              value={formData['Pulse Frequency (Hz)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="Pulse Duration (ns)">Pulse Duration (ns)</label>
            <input 
              type="number" 
              step="1"
              id="Pulse Duration (ns)" 
              name="Pulse Duration (ns)" 
              value={formData['Pulse Duration (ns)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="Scan Speed (mm/min)">Scan Speed (mm/min)</label>
            <input 
              type="number" 
              step="1"
              id="Scan Speed (mm/min)" 
              name="Scan Speed (mm/min)" 
              value={formData['Scan Speed (mm/min)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="Hatch Spacing (µm)">Hatch Spacing (µm)</label>
            <input 
              type="number" 
              step="1"
              id="Hatch Spacing (µm)" 
              name="Hatch Spacing (µm)" 
              value={formData['Hatch Spacing (µm)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="Spot Diameter (µm)">Spot Diameter (µm)</label>
            <input 
              type="number" 
              step="1"
              id="Spot Diameter (µm)" 
              name="Spot Diameter (µm)" 
              value={formData['Spot Diameter (µm)']} 
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="No. of Passes">No. of Passes</label>
          <input 
            type="number" 
            step="1"
            id="No. of Passes" 
            name="No. of Passes" 
            value={formData['No. of Passes']} 
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={handleClear}
            disabled={isLoading}
          >
            <RotateCcw size={16} />
            Clear
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isLoading}
          >
            <Play size={16} />
            {isLoading ? 'Predicting...' : 'Predict'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
