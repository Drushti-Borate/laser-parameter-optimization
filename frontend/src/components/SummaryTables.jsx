import React from 'react';
import './SummaryTables.css';

const INPUT_META = [
  { key: 'Material',              unit: ''        },
  { key: 'Laser Power (W)',       unit: 'W'       },
  { key: 'Pulse Frequency (Hz)',  unit: 'Hz'      },
  { key: 'Pulse Duration (ns)',   unit: 'ns'      },
  { key: 'Scan Speed (mm/min)',   unit: 'mm/min'  },
  { key: 'Hatch Spacing (µm)',    unit: 'µm'      },
  { key: 'No. of Passes',        unit: ''        },
  { key: 'Spot Diameter (µm)',    unit: 'µm'      },
];

const OUTPUT_META = [
  { key: 'Dimple Diameter (µm)',      label: 'Dimple Diameter',    unit: 'µm'      },
  { key: 'Dimple Depth (µm)',         label: 'Dimple Depth',       unit: 'µm'      },
  { key: 'HAZ (µm)',                  label: 'HAZ',                unit: 'µm'      },
  { key: 'Spatter Index',             label: 'Spatter Index',      unit: '—'       },
  { key: 'Surface Roughness Ra (µm)', label: 'Surface Roughness',  unit: 'µm (Ra)' },
  { key: 'MRR (mm3/min)',             label: 'MRR',                unit: 'mm³/min' },
];

const SummaryTables = ({ formData, results }) => {
  if (!formData || !results) return null;

  return (
    <div className="summary-tables-wrapper">
      {/* INPUT SUMMARY */}
      <div className="summary-card">
        <h3 className="summary-title">Input Summary</h3>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Value</th>
              <th>Unit</th>
            </tr>
          </thead>
          <tbody>
            {INPUT_META.map(({ key, unit }) => (
              <tr key={key}>
                <td className="param-name">{key.replace(/ \(.*?\)/, '')}</td>
                <td className="param-value">{String(formData[key])}</td>
                <td className="param-unit">{unit || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* OUTPUT SUMMARY */}
      <div className="summary-card">
        <h3 className="summary-title">Output Summary</h3>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Predicted Value</th>
              <th>Unit</th>
            </tr>
          </thead>
          <tbody>
            {OUTPUT_META.map(({ key, label, unit }) => (
              <tr key={key}>
                <td className="param-name">{label}</td>
                <td className="param-value highlight">{results[key]?.toFixed(4)}</td>
                <td className="param-unit">{unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SummaryTables;
